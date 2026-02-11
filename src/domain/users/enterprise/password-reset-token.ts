import { User } from './user';

export interface PasswordResetTokenProps {
  id: string;
  token: string;
  userId: string;
  expiresAt: Date;
  createdAt?: Date;
  usedAt?: Date | null;
  user?: User;
}

export class PasswordResetToken {
  public readonly id: string;
  public readonly token: string;
  public readonly userId: string;
  public readonly expiresAt: Date;
  public readonly createdAt: Date;
  public readonly usedAt: Date | null;
  public user?: User;

  constructor(props: PasswordResetTokenProps) {
    this.id = props.id;
    this.token = props.token;
    this.userId = props.userId;
    this.expiresAt = new Date(props.expiresAt);
    this.createdAt = props.createdAt ? new Date(props.createdAt) : new Date();
    this.usedAt = props.usedAt ?? null;
    if (props.user) this.user = props.user;
  }

  static fromPrimitives(props: PasswordResetTokenProps): PasswordResetToken {
    return new PasswordResetToken({
      ...props,
      expiresAt: new Date(props.expiresAt),
      createdAt: props.createdAt ? new Date(props.createdAt) : undefined,
      usedAt: props.usedAt ? new Date(props.usedAt) : null,
    });
  }
}