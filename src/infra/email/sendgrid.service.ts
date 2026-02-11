
import { EmailData, EmailSender } from "@/domain/users/application/email/email-sender";
import { Injectable } from "@nestjs/common";
import sgMail from "@sendgrid/mail";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class SendgridServiceSender implements EmailSender {
  constructor(private configService: ConfigService) {
    sgMail.setApiKey(this.configService.get<string>('SENDGRID_API_KEY')!);
  }

  async send(data: EmailData): Promise<void> {
    const msg = {
      to: this.configService.get<string>('SENDGRID_SENDER') || "joelsmbengui@gmail.com",
      from: this.configService.get<string>('SENDGRID_SENDER') || "joelsmbengui@gmail.com",
      subject: `Nova Reclamação: ${data.title}`,
      text: `Olá ${data.firstName}, sua reclamação foi registrada com sucesso!`,
      html: `
        <h3>Detalhes da Reclamação</h3>
        <p><strong>Nome:</strong> ${data.firstName} ${data.lastName}</p>
        <p><strong>Título:</strong> ${data.title}</p>
        <p><strong>Categoria:</strong> ${data.category}</p>
        <p><strong>Tipo:</strong> ${data.type}</p>
        <p><strong>Descrição:</strong> ${data.description}</p>
        <p><strong>Telefone:</strong> ${data.phone}</p>
        <p><strong>Projeto:</strong> ${data.project}</p>
        <p><strong>Duração:</strong> ${data.duration}</p>
      `,
    };

    try {
      await sgMail.send(msg);
    } catch (error) {
      throw new Error("Falha no envio do email")
    }
  }

}