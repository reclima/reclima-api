import { PrismaService } from '@/infra/database/prisma/prisma.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class GenerateUniqueUsernameUseCase {
  constructor(private prisma: PrismaService) {}

  async execute(firstName: string, lastName: string): Promise<string> {
    let username = `${firstName.toLowerCase()}.${lastName.toLowerCase()}`;

    let user = await this.prisma.auditor.findUnique({
      where: {
        username: username, 
      },
    });

    let counter = 1;
    while (user) {
      username = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${counter}`;
      user = await this.prisma.auditor.findUnique({
        where: {
          username: username,
        },
      });
      counter++;
    }

    return username;
  }
}
