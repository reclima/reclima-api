import { Auditor as AuditorPrisma, Project } from "@prisma/client";
import { Auditor as AuditorDomain } from "@/domain/project/enterprise/auditor";

export class PrismaAuditorMapper {
  static toDomain(auditor: AuditorPrisma & { listProject?: any, profile?: any }): AuditorDomain {

    return {
      id: auditor.id,
      email: auditor.email,
      firstName: auditor.firstName,
      isFirstTime: auditor.isFirstTime,
      lastName: auditor.lastName,
      password: auditor.password,
      phone: auditor.phone,
      profileId: auditor.profileId,
      username: auditor.username,
      position: auditor.position,
      profile: auditor.profile,
      createdAt: auditor.createdAt,
      listProjects: auditor.listProject,
      listProjectsId: auditor.listProject ? auditor.listProject.map(item => item.id) : []
    }
  }

  static toPrisma(auditor: AuditorDomain): AuditorPrisma {
    return {
      id: auditor.id,
      createdAt: auditor.createdAt,
      email: auditor.email,
      firstName: auditor.firstName,
      lastName: auditor.lastName,
      password: auditor.password,
      phone: auditor.phone,
      profileId: auditor.profileId,
      username: auditor.username,
      position: auditor.position,
      isFirstTime: auditor.isFirstTime,
      isDeleted: false
    }
  }
}