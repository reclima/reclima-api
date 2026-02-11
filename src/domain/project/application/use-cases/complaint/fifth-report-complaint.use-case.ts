import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { Injectable } from "@nestjs/common";

@Injectable()
export class FifthReportComplaintUseCase {
  constructor(private readonly prisma: PrismaService) { }

  async execute() {
    const complaintsByProject = await this.prisma.complaint.groupBy({
      by: ['projectId', 'status'],
      _count: { status: true },
    });

    const projects = await this.prisma.project.findMany({
      include: {
        listAuditors: true
      },
    });

    const data = projects.map((project) => {
      const complaints = complaintsByProject.filter(
        (c) => c.projectId === project.id
      );

      return {
        projectId: project.id,
        projectName: project.name,
        auditorName: project.listAuditors.length > 0 ? project.listAuditors[0].firstName + ' ' + project.listAuditors[0].firstName : 'Não atribuído',
        totalComplaints: complaints.reduce((sum, c) => sum + c._count.status, 0),
        status: {
          'Não Resolvido': complaints.find((c) => c.status === 'NotSolved')?._count.status || 0,
          Encaminhado: complaints.find((c) => c.status === 'Forwarded')?._count.status || 0,
          'Em Resolução': complaints.find((c) => c.status === 'ResolutionTime')?._count.status || 0,
          Resolvido: complaints.find((c) => c.status === 'Solved')?._count.status || 0,
        },
      };
    });

    return data;
  }
}