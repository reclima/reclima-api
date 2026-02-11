import { PrismaService } from '@/infra/database/prisma/prisma.service';
import { Injectable } from '@nestjs/common';

@Injectable()
export class FirstReportComplaintUseCase {
  constructor(private readonly prisma: PrismaService) { }

  async execute() {
    const totalComplaints = await this.prisma.complaint.count();
    const complaintsByStatus = await this.prisma.complaint.groupBy({
      by: ['status'],
      _count: true,
    });

    const complaintsByCategory = await this.prisma.complaint.groupBy({
      by: ['category'],
      _count: true,
    });

    const complaintsByChannel = await this.prisma.complaint.groupBy({
      by: ['channel'],
      _count: true,
    });

    /* const avgResolutionTimes = await this.prisma.complaint.aggregate({
      _avg: { resolutionDate: true },
    }); */

    return {
      totalComplaints,
      complaintsByStatus,
      complaintsByCategory,
      complaintsByChannel,
      avgResolutionTimes: 5 //avgResolutionTimes._avg.resolutionDate,
    };
  }
}
