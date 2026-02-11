import { IEmailService } from '@/domain/users/application/email/i-email.service';
import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService implements IEmailService {
  private transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASS,
    },
  });

  async send(to: string, subject: string, html: string) {
    await this.transporter.sendMail({
      from: `"Reclima MRR" <${process.env.GMAIL_USER}>`,
      to, subject, html,
    });
  }

  async sendResetPasswordEmail(to: string, data: { name: string; resetUrl: string; token: string; }): Promise<void> {
    const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .button { 
          display: inline-block; 
          padding: 12px 24px; 
          background-color: #2563eb; 
          color: white; 
          text-decoration: none; 
          border-radius: 6px; 
          margin: 20px 0; 
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Redefinição de Senha</h1>
        <p>Olá ${data.name},</p>
        <p>Recebemos uma solicitação para redefinir sua senha. Clique no botão abaixo para criar uma nova senha:</p>
        <a href="${data.resetUrl}" class="button">Redefinir Senha</a>
        <p>Se você não solicitou esta alteração, ignore este email.</p>
        <p>Este link expira em 1 hora.</p>
        <hr>
        <p><small>Se o botão não funcionar, copie e cole este link no navegador:</small></p>
        <p><small>${data.resetUrl}</small></p>
      </div>
    </body>
    </html>
  `;

    await this.send(to, 'Redefinição de Senha', html);
  }
}