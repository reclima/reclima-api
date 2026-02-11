import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { Injectable } from "@nestjs/common";

@Injectable()
export class SecondReportComplaintUseCase {
  constructor(private readonly prisma: PrismaService) { }

  async execute() {
    const auditorComplaints = await this.prisma.auditor.findMany({
      where: { isDeleted: false },
      include: {
        listProject: {
          include: {
            complaints: true,
          },
        },
      },
    });

    const auditorPerformance = auditorComplaints.map((auditor) => {
      const totalComplaints = auditor.listProject.flatMap((p) => p.complaints).length;
      const resolvedComplaints = auditor.listProject
        .flatMap((p) => p.complaints)
        .filter((c) => c.status === 'Solved').length;

      const avgResolutionTime = auditor.listProject.flatMap((p) => p.complaints)
        .filter((c) => c.status === 'Solved' && c.resolutionDate)
        .reduce((acc, c) => acc + (new Date(c.resolutionDate?.toString() + '').getTime() - new Date(c.receivedAt).getTime()), 0) /
        resolvedComplaints || 0;

      return {
        auditor: `${auditor.firstName} ${auditor.lastName}`,
        totalComplaints,
        resolvedComplaints,
        avgResolutionTime: avgResolutionTime / (1000 * 60 * 60), // Convertendo para horas
      };
    });

    return auditorPerformance;
  }
}