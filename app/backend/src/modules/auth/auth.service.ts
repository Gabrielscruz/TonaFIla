import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OAuth2Client } from 'google-auth-library';
import { JwtService } from '@nestjs/jwt';
import * as nodemailer from 'nodemailer';

import { PrismaService } from '../../common/database/prisma.service';
import { GoogleLoginDto } from './dto/google-login.dto';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { VerifyCodeDto } from './dto/verify-code.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { scryptSync, randomBytes, randomInt } from 'crypto';

@Injectable()
export class AuthService {
  private readonly googleClient = new OAuth2Client();
  private readonly mailer: nodemailer.Transporter;

  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
  ) {
    const smtpHost = this.configService.get<string>('SMTP_HOST');
    const smtpPort = this.configService.get<number>('SMTP_PORT');
    const smtpUser = this.configService.get<string>('SMTP_USER');
    const smtpPass = this.configService.get<string>('SMTP_PASS');

    if (smtpHost && smtpUser && smtpPass) {
      this.mailer = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort || 587,
        secure: (smtpPort || 587) === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });
    } else {
      // Dev fallback – logs email to console
      this.mailer = nodemailer.createTransport({ jsonTransport: true });
    }
  }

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

  // ─── Password Reset Flow ────────────────────────────────────────

  async forgotPassword(payload: ForgotPasswordDto) {
    const user = await this.prisma.user.findUnique({ where: { email: payload.email } });

    // Always return success to prevent email enumeration
    if (!user) {
      return { message: 'Se este e-mail estiver cadastrado, você receberá um código de recuperação.' };
    }

    // Delete any previous tokens for this email
    await this.prisma.passwordResetToken.deleteMany({ where: { email: payload.email } });

    // Generate a 6-digit OTP code
    const code = String(randomInt(100000, 999999));
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

    await this.prisma.passwordResetToken.create({
      data: { email: payload.email, code, expiresAt },
    });

    // Send e-mail
    const smtpConfigured = Boolean(this.configService.get<string>('SMTP_HOST'));
    const mailOptions = {
      from: this.configService.get<string>('SMTP_FROM', '"Tô na Fila" <noreply@tonafila.com>'),
      to: payload.email,
      subject: 'Código de Recuperação de Senha - Tô na Fila',
      html: `
        <div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;padding:20px">
          <h2 style="color:#111C2D">Recuperação de Senha</h2>
          <p>Olá, <strong>${user.name}</strong>!</p>
          <p>Seu código de recuperação é:</p>
          <div style="background:#F7F9FB;border:2px solid #FFD700;border-radius:12px;padding:20px;text-align:center;margin:20px 0">
            <span style="font-size:32px;font-weight:800;letter-spacing:8px;color:#111C2D">${code}</span>
          </div>
          <p>O código expira em <strong>15 minutos</strong>.</p>
          <p style="color:#57657A;font-size:13px">Se você não solicitou a redefinição de senha, ignore este e-mail.</p>
        </div>
      `,
    };

    try {
      const info = await this.mailer.sendMail(mailOptions);

      // If using dev jsonTransport, log the code to console
      if (!smtpConfigured) {
        console.log('╔══════════════════════════════════════╗');
        console.log('║  CÓDIGO DE RECUPERAÇÃO (DEV MODE)    ║');
        console.log(`║  E-mail: ${payload.email}`);
        console.log(`║  Código: ${code}                     ║`);
        console.log('╚══════════════════════════════════════╝');
      }
    } catch (error) {
      console.error('Erro ao enviar e-mail:', error);
      // Still return success so user doesn't know if email exists
    }

    return { message: 'Se este e-mail estiver cadastrado, você receberá um código de recuperação.' };
  }

  async verifyResetCode(payload: VerifyCodeDto) {
    const token = await this.prisma.passwordResetToken.findFirst({
      where: {
        email: payload.email,
        code: payload.code,
        expiresAt: { gte: new Date() },
      },
    });

    if (!token) {
      throw new BadRequestException('Código inválido ou expirado.');
    }

    return { message: 'Código verificado com sucesso.', valid: true };
  }

  async resetPassword(payload: ResetPasswordDto) {
    const token = await this.prisma.passwordResetToken.findFirst({
      where: {
        email: payload.email,
        code: payload.code,
        expiresAt: { gte: new Date() },
      },
    });

    if (!token) {
      throw new BadRequestException('Código inválido ou expirado.');
    }

    const user = await this.prisma.user.findUnique({ where: { email: payload.email } });
    if (!user) {
      throw new BadRequestException('Usuário não encontrado.');
    }

    // Hash the new password
    const salt = randomBytes(16).toString('hex');
    const hashedBuffer = scryptSync(payload.newPassword, salt, 64);
    const passwordHash = `${salt}:${hashedBuffer.toString('hex')}`;

    await this.prisma.user.update({
      where: { email: payload.email },
      data: { passwordHash },
    });

    // Clean up all tokens for this email
    await this.prisma.passwordResetToken.deleteMany({ where: { email: payload.email } });

    return { message: 'Senha redefinida com sucesso.' };
  }

  // ─── Helpers ─────────────────────────────────────────────────────

  private getGoogleAudiences() {
    return this.configService
      .get<string>('GOOGLE_CLIENT_IDS', '')
      .split(',')
      .map((value) => value.trim())
      .filter(Boolean);
  }
}



