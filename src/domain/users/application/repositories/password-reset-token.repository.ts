import { PasswordResetToken } from "../../enterprise/password-reset-token";


export abstract class IPasswordResetTokenRepository {
  abstract withTransaction(tx: any): this
  abstract create(passwordResetToken: Omit<PasswordResetToken, 'id' | 'createdAt' | 'usedAt'>): Promise<PasswordResetToken>;
  abstract findByToken(token: string): Promise<PasswordResetToken | null>;
  abstract findByUserId(userId: string): Promise<PasswordResetToken | null>;
  abstract delete(id: string): Promise<void>;
  abstract deleteByUserId(userId: string): Promise<void>;
}