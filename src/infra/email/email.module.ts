import { Module } from "@nestjs/common";
import { EmailSender } from "@/domain/users/application/email/email-sender";
import { SendgridServiceSender } from "./sendgrid.service";
import { IEmailService } from "@/domain/users/application/email/i-email.service";
import { EmailService } from "./email.service";

@Module({
  providers: [
    {
      provide: EmailSender,
      useClass: SendgridServiceSender
    },
    {
      provide: IEmailService,
      useClass: EmailService
    }
  ],
  exports: [
    EmailSender,
    IEmailService
  ]
})
export class EmailModule { }