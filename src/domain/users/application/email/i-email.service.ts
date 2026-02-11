export abstract class IEmailService {
  abstract send(to: string, subject: string, html: string): Promise<void>;
  abstract sendResetPasswordEmail(to: string, data: {
    name: string,
    resetUrl: string,
    token: string,
  }): Promise<void>;
}