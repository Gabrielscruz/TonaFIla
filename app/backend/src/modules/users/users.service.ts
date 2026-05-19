import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../common/database/prisma.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import { randomBytes } from 'crypto';

@Injectable()
export class UsersService {
  private readonly uploadsDir = join(process.cwd(), 'uploads', 'avatars');

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {
    if (!existsSync(this.uploadsDir)) {
      mkdirSync(this.uploadsDir, { recursive: true });
    }
  }

  async getMe(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        photoUrl: true,
        status: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new UnauthorizedException('Usuário não encontrado.');
    }

    return user;
  }

  async updateMe(userId: number, payload: UpdateUserDto) {
    const data: Record<string, any> = {};

    if (payload.name !== undefined) {
      data.name = payload.name;
    }

    if (payload.phone !== undefined) {
      data.phone = payload.phone;
    }

    if (payload.photoBase64) {
      const photoUrl = this.saveBase64Image(payload.photoBase64);
      data.photoUrl = photoUrl;
    }

    const user = await this.prisma.user.update({
      where: { id: userId },
      data,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        photoUrl: true,
        status: true,
        createdAt: true,
      },
    });

    return user;
  }

  extractUserId(authHeader: string | undefined): number {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Token não fornecido.');
    }

    const token = authHeader.replace('Bearer ', '');

    try {
      const payload = this.jwtService.verify(token);
      return payload.sub;
    } catch {
      throw new UnauthorizedException('Token inválido ou expirado.');
    }
  }

  private saveBase64Image(base64Data: string): string {
    // Expected format: data:image/png;base64,iVBOR...
    const matches = base64Data.match(/^data:image\/(\w+);base64,(.+)$/);

    if (!matches) {
      throw new BadRequestException('Formato de imagem inválido. Envie em base64 (data:image/...).');
    }

    const ext = matches[1];
    const data = matches[2];
    const buffer = Buffer.from(data, 'base64');

    const fileName = `${randomBytes(16).toString('hex')}.${ext}`;
    const filePath = join(this.uploadsDir, fileName);

    writeFileSync(filePath, buffer);

    return `/uploads/avatars/${fileName}`;
  }
}
