import { IPasswordResetTokenRepository } from "@/domain/users/application/repositories/password-reset-token.repository";
import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { PrismaService } from "../prisma.service";
import { PasswordResetToken } from "@/domain/users/enterprise/password-reset-token";


@Injectable()
export class PrismaPasswordResetTokenRepository implements IPasswordResetTokenRepository {
  private tx: Prisma.TransactionClient | null = null;

  constructor(private prisma: PrismaService) { }

  private get db() {
    return this.tx ?? this.prisma;
  }

  withTransaction(tx: any): this {
    const clone = Object.create(this);
    clone.tx = tx;
    return clone;
  }

  async create(passwordResetToken: Omit<PasswordResetToken, "id" | "createdAt" | "usedAt">): Promise<PasswordResetToken> {
    // Atenção: O método recebe um objeto sem "id", "createdAt" e "usedAt".
    const created = await this.db.passwordResetToken.create({
      data: {
        token: passwordResetToken.token,
        userId: passwordResetToken.userId,
        expiresAt: passwordResetToken.expiresAt,
      },
    });

    return new PasswordResetToken({
      id: created.id,
      token: created.token,
      userId: created.userId,
      expiresAt: created.expiresAt,
      createdAt: created.createdAt,
      usedAt: created.usedAt,
    });
  }

  async findByToken(token: string): Promise<PasswordResetToken | null> {
    const found = await this.prisma.passwordResetToken.findUnique({
      where: { token },
    });

    if (!found) return null;

    return new PasswordResetToken({
      id: found.id,
      token: found.token,
      userId: found.userId,
      expiresAt: found.expiresAt,
      createdAt: found.createdAt,
      usedAt: found.usedAt,
    });
  }

  async findByUserId(userId: string): Promise<PasswordResetToken | null> {
    const found = await this.prisma.passwordResetToken.findFirst({
      where: { userId },
      orderBy: { createdAt: "desc" }
    });

    if (!found) return null;

    return new PasswordResetToken({
      id: found.id,
      token: found.token,
      userId: found.userId,
      expiresAt: found.expiresAt,
      createdAt: found.createdAt,
      usedAt: found.usedAt,
    });
  }

  async delete(id: string): Promise<void> {
    await this.db.passwordResetToken.delete({
      where: { id },
    });
  }

  async deleteByUserId(userId: string): Promise<void> {
    await this.db.passwordResetToken.deleteMany({
      where: { userId },
    });
  }
}