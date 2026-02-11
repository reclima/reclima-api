import { Project as ProjectPrisma } from "@prisma/client";
import { Project as ProjectDomain } from "@/domain/project/enterprise/project";

export class PrismaProjectMapper {
  static toDomain(project: ProjectPrisma & { listNeighborhood?: any, listNeighborhoodId?: any,  _count: { complaints: number } }): ProjectDomain {

    return {
      id: project.id,
      name: project.name,
      code: project.code,
      auditor: project.auditor,
      characteristics: project.characteristics,
      contractor: project.contractor,
      endDate: project.endDate,
      startDate: project.startDate,
      listNeighborhood: project.listNeighborhood,
      listNeighborhoodId: project.listNeighborhood ? project.listNeighborhood.map(item => item.id) : [],
      totalComplaints: project._count.complaints
    }
  }

  static toPrisma(project: ProjectDomain): ProjectPrisma {
    return {
      id: project.id,
      name: project.name,
      code: project.code,
      auditor: project.auditor,
      characteristics: project.characteristics,
      contractor: project.contractor,
      endDate: project.endDate,
      startDate: project.startDate,
      createdAt: new Date(),
      isDeleted: false
    }
  }
}