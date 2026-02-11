import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { Injectable } from "@nestjs/common";

@Injectable()
export class ThirdReportComplaintUseCase {
  constructor(private readonly prisma: PrismaService) { }

  async execute() {
    const satisfactionData = await this.prisma.complaint.groupBy({
      by: ['satisfactionLevel'],
      _count: { satisfactionLevel: true },
    });

    const comments = await this.prisma.complaint.findMany({
      where: { satisfactionLevel: { not: null } },
      select: {
        satisfactionLevel: true,
        resolutionSummary: true,
      },
    });

    return {
      satisfactionDistribution: satisfactionData.map((item) => ({
        level: item.satisfactionLevel,
        count: item._count.satisfactionLevel,
      })),
      comments: comments.map((c) => ({
        level: c.satisfactionLevel,
        summary: c.resolutionSummary || 'Sem resumo',
      })),
    };
  }
}