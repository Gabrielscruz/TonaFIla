import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OAuth2Client } from 'google-auth-library';
import { JwtService } from '@nestjs/jwt';

import { PrismaService } from '../../common/database/prisma.service';
import { GoogleLoginDto } from './dto/google-login.dto';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { scryptSync, randomBytes } from 'crypto';

@Injectable()
export class AuthService {
  private readonly googleClient = new OAuth2Client();

  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
  ) {}

  async login(payload: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: payload.email } });
    if (!user || !user.passwordHash) {
      throw new UnauthorizedException('Credenciais incorretas.');
    }

    const [salt, key] = user.passwordHash.split(':');
    const hashedBuffer = scryptSync(payload.password, salt, 64);
    
    if (key !== hashedBuffer.toString('hex')) {
       throw new UnauthorizedException('Credenciais incorretas.');
    }

    const token = await this.jwtService.signAsync({ sub: user.id, email: user.email });

    return {
      message: 'Login realizado com sucesso.',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        photoUrl: user.photoUrl,
      },
      token,
    };
  }

  async register(payload: RegisterDto) {
    const existing = await this.prisma.user.findUnique({ where: { email: payload.email } });
    if (existing) {
      throw new BadRequestException('Este e-mail já está em uso.');
    }

    // Basic password hash logic without bcrypt
    const salt = randomBytes(16).toString('hex');
    const hashedBuffer = scryptSync(payload.password, salt, 64);
    const passwordHash = `${salt}:${hashedBuffer.toString('hex')}`;

    const user = await this.prisma.user.create({
      data: {
        name: payload.name,
        email: payload.email,
        passwordHash,
      },
      select: {
        id: true,
        name: true,
        email: true,
      }
    });

    const token = await this.jwtService.signAsync({ sub: user.id, email: user.email });

    return {
      message: 'Conta criada com sucesso.',
      user,
      token,
    };
  }

  async loginWithGoogle(payload: GoogleLoginDto) {
    const audience = this.getGoogleAudiences();

    if (audience.length === 0) {
      throw new BadRequestException(
        'Configure GOOGLE_CLIENT_IDS no backend para habilitar login com Google.',
      );
    }

    const ticket = await this.googleClient.verifyIdToken({
      idToken: payload.idToken,
      audience,
    });

    const googleUser = ticket.getPayload();

    if (!googleUser?.email) {
      throw new UnauthorizedException('Token do Google inválido: e-mail não encontrado.');
    }

    const fallbackName = googleUser.email.split('@')[0];

    const user = await this.prisma.user.upsert({
      where: {
        email: googleUser.email,
      },
      create: {
        email: googleUser.email,
        name: googleUser.name ?? fallbackName,
        photoUrl: googleUser.picture ?? null,
      },
      update: {
        name: googleUser.name ?? fallbackName,
        photoUrl: googleUser.picture ?? null,
      },
    });

    const token = await this.jwtService.signAsync({ sub: user.id, email: user.email });

    return {
      message: 'Login com Google realizado com sucesso.',
      user,
      token,
    };
  }

  private getGoogleAudiences() {
    return this.configService
      .get<string>('GOOGLE_CLIENT_IDS', '')
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean);
  }
}
