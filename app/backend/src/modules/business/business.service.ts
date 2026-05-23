import { Injectable, UnauthorizedException, BadRequestException, NotFoundException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../common/database/prisma.service';
import { CreateBusinessDto } from './dto/create-business.dto';
import { UpdateBusinessDto } from './dto/update-business.dto';
import { Prisma } from '@prisma/client';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import { randomBytes } from 'crypto';

@Injectable()
export class BusinessService {
  private readonly uploadsDir = join(process.cwd(), 'uploads', 'business_media');

  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {
    if (!existsSync(this.uploadsDir)) {
      mkdirSync(this.uploadsDir, { recursive: true });
    }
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

  async findMyBusiness(ownerUserId: number) {
    const business = await this.prisma.business.findFirst({
      where: { ownerUserId },
      include: {
        media: { orderBy: { order: 'asc' } },
      },
    });
    
    if (!business) {
      throw new NotFoundException('Empresa não encontrada para este usuário');
    }
    return business;
  }

  async create(ownerUserId: number, dto: CreateBusinessDto) {
    // Check if use already has a business limit
    const existing = await this.prisma.business.findFirst({ where: { ownerUserId } });
    if (existing) {
      throw new BadRequestException('Usuário já possui uma empresa cadastrada.');
    }

    const { name, ...rest } = dto;
    const slug = this.generateSlug(name);

    return this.prisma.business.create({
      data: {
        name,
        slug,
        ownerUserId,
        category: rest.category,
        description: rest.description,
        videoUrl: rest.videoUrl,
      },
      include: { media: true }
    });
  }

  async updateMyBusiness(ownerUserId: number, dto: UpdateBusinessDto) {
    const business = await this.prisma.business.findFirst({
      where: { ownerUserId },
    });

    if (!business) throw new NotFoundException('Empresa não encontrada.');

    const data: Prisma.BusinessUpdateInput = {};
    if (dto.name !== undefined) data.name = dto.name;
    if (dto.description !== undefined) data.description = dto.description;
    if (dto.category !== undefined) data.category = dto.category;
    if (dto.videoUrl !== undefined) data.videoUrl = dto.videoUrl;

    if (dto.videoBase64) {
      data.videoUrl = this.saveBase64Media(dto.videoBase64);
    }

    const updated = await this.prisma.business.update({
      where: { id: business.id },
      data,
      include: { media: true },
    });

    if (dto.photosBase64 && dto.photosBase64.length > 0) {
      await this.prisma.businessMedia.deleteMany({
        where: { businessId: business.id, type: 'photo' },
      });

      const mediaRecords = dto.photosBase64.map((base64, index) => {
        const url = this.saveBase64Media(base64);
        return {
          businessId: business.id,
          url,
          type: 'photo',
          order: index,
        };
      });

      await this.prisma.businessMedia.createMany({
        data: mediaRecords,
      });
    }

    return this.prisma.business.findUnique({
      where: { id: business.id },
      include: { media: { orderBy: { order: 'asc' } } },
    });
  }

  private generateSlug(name: string): string {
    return name
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '') + '-' + randomBytes(4).toString('hex');
  }

  private saveBase64Media(base64Data: string): string {
    const matches = base64Data.match(/^data:(image|video)\/(\w+);base64,(.+)$/);
    if (!matches) {
      throw new BadRequestException('Formato de mídia inválido. Envie em base64 (data:image/... ou data:video/...).');
    }
    const ext = matches[2];
    const data = matches[3];
    const buffer = Buffer.from(data, 'base64');
    const fileName = `${randomBytes(16).toString('hex')}.${ext}`;
    const filePath = join(this.uploadsDir, fileName);
    writeFileSync(filePath, buffer);
    return `/uploads/business_media/${fileName}`;
  }
}
