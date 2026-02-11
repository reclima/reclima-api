import { PrismaService } from "@/infra/database/prisma/prisma.service";
import { Injectable } from "@nestjs/common";

@Injectable()
export class FourthReportComplaintUseCase {
  constructor(private readonly prisma: PrismaService) { }

  async execute() {
    const complaintsByLocation = await this.prisma.complaint.groupBy({
      by: ['projectId'],
      _count: { projectId: true },
      where: { isDeleted: false },
    });

    const locations = await this.prisma.project.findMany({
      include: {
        listNeighborhood: {
          include: {
            commune: {
              include: {
                municipality: {
                  include: {
                    province: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    const data = locations.map((project) => {
      const complaintCount = complaintsByLocation.find(
        (c) => c.projectId === project.id
      )?._count.projectId || 0;

      const location = project.listNeighborhood[0]?.commune?.municipality?.province;

      return {
        province: location?.name || 'Não especificado',
        municipality: project.listNeighborhood[0]?.commune?.municipality?.name || 'Não especificado',
        commune: project.listNeighborhood[0]?.commune?.name || 'Não especificado',
        neighborhood: project.listNeighborhood.map((n) => n.name).join(', '),
        complaintCount,
      };
    });

    return data;
  }
}
