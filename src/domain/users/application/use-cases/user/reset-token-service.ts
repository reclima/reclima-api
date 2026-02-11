import { IAuditorsRepository } from "@/domain/project/application/repositories/auditor.repository";
import { Injectable } from "@nestjs/common";
import { IPasswordResetTokenRepository } from "../../repositories/password-reset-token.repository";

@Injectable()
export class ResetTokenService {
  constructor(
    private userRepository: IAuditorsRepository,
    private readonly tokenRepository: IPasswordResetTokenRepository,
  ) { }

  async validateToken(token: string): Promise<boolean> {
    try {
      if (!token || typeof token !== 'string' || token.length < 10) {
        // Invalid format
        return false;
      }

      // Token lookup
      const resetToken = await this.tokenRepository.findByToken(token);

      if (!resetToken) {
        // Token doesn't exist in DB
        return false;
      }

      // Token expired? Defensive parsing (in case expiresAt serializes to string)
      const expiryDate = resetToken.expiresAt instanceof Date
        ? resetToken.expiresAt
        : new Date(resetToken.expiresAt);

      if (isNaN(expiryDate.getTime()) || expiryDate < new Date()) {
        // Expired or invalid date
        // Optionally: cleanup expired token
        try {
          await this.tokenRepository.delete(resetToken.id);
        } catch (e) {
          // silent cleanup failure
        }
        return false;
      }

      // User check (if desired for extra control)
      const user = await this.userRepository.findById(resetToken.userId);

      if (!user) {
        // Associated user not found or account disabled/deleted
        return false;
      }

      // If everything passed, the token is valid
      return true;
    } catch (error) {
      // Log error if needed (but do not leak details)
      // console.error('validateToken error', error);
      return false;
    }
  }
}