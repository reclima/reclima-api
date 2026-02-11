import { Injectable } from '@nestjs/common';
import { randomBytes, randomUUID } from 'crypto';
import { addHours } from 'date-fns';

import { IAuditorsRepository } from '@/domain/project/application/repositories/auditor.repository';
import { IPasswordResetTokenRepository } from '../../repositories/password-reset-token.repository';
import { PasswordResetToken } from '@/domain/users/enterprise/password-reset-token';
import { IEmailService } from '../../email/i-email.service';

@Injectable()
export class ForgotPasswordUseCase {
  constructor(
    private userRepository: IAuditorsRepository,
    private readonly tokenRepository: IPasswordResetTokenRepository,
    private readonly mailService: IEmailService,
  ) { }

  async execute(email: string): Promise<void> {
    // 1. Buscar usuário pelo email
    const user = await this.userRepository.findByEmail(email);

    // Por segurança, não revelamos se o email existe ou não
    if (!user) {
      // Log para debug, mas não informamos ao usuário
      return;
    }

    // 2. Invalidar tokens anteriores
    await this.tokenRepository.deleteByUserId(user.id);

    // 3. Gerar novo token
    const token = randomBytes(32).toString('hex');
    const expiresAt = addHours(new Date(), 1); // Expira em 1 hora

    let passwordResetToken = new PasswordResetToken({
      id: randomUUID(),
      createdAt: new Date(),
      usedAt: null,
      token,
      userId: user.id,
      expiresAt,
    });

    await this.tokenRepository.create(passwordResetToken);

    // 4. Enviar email
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${token}`;

    await this.mailService.sendResetPasswordEmail(user.email, {
      name: user.firstName + ' ' + user.lastName,
      resetUrl,
      token,
    });
  }
}