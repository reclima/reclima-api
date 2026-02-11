
import { Public } from "@/infra/auth/public";
import { SendgridServiceSender } from '@/infra/email/sendgrid.service';
import { Controller, Post, Body } from '@nestjs/common';

@Controller('user-complaints')
@Public()
export class UserComplaintsController {
  constructor(private readonly sendGridService: SendgridServiceSender) {}

  @Post()
  async createComplaint(@Body() data: any) {
    await this.sendGridService.send(data);

    return { message: 'Reclamação registrada e e-mail enviado!' };
  }
}