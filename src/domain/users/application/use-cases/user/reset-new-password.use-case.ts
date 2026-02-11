import { Injectable, BadRequestException } from '@nestjs/common';
import { hash } from 'bcrypt';

import { IAuditorsRepository } from '@/domain/project/application/repositories/auditor.repository';
import { IPasswordResetTokenRepository } from '../../repositories/password-reset-token.repository';

@Injectable()
export class ResetPasswordUseCase {
  constructor(
    private userRepository: IAuditorsRepository,
    private readonly tokenRepository: IPasswordResetTokenRepository,
  ) { }

  async execute(token: string, newPassword: string): Promise<void> {
    // 1. Buscar token válido
    const resetToken = await this.tokenRepository.findByToken(token);

    if (!resetToken) {
      throw new BadRequestException('Invalid or expired reset token');
    }

    // 2. Verificar expiração
    if (resetToken.expiresAt < new Date()) {
      await this.tokenRepository.delete(resetToken.id);
      throw new BadRequestException('Token has expired');
    }

    // 3. Verificar se a senha é diferente da anterior
    const user = await this.userRepository.findById(resetToken.userId);

    if (!user) {
      throw new BadRequestException('User not found');
    }

    /* const isSamePassword = await compare(newPassword, user.getPassword());

    if (isSamePassword) {
      throw new BadRequestException('New password must be different from the current one');
    } */

    // 4. Atualizar senha
    const hashedPassword = await hash(newPassword, 10);

    await this.userRepository.updatePassword(user.id, hashedPassword);

    // 5. Invalidar todos os tokens do usuário
    await this.tokenRepository.deleteByUserId(user.id);
  }
}