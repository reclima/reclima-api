import { AuditorProfile as AuditorProfileDomain } from "@/domain/users/enterprise/auditor-profile";
import { Profile as AuditorProfilePrisma } from "@prisma/client";

export class PrismaAuditorProfileMapper {
  static toDomain(auditorProfile: AuditorProfilePrisma & {
    permissions: {
      id: string;
      isDeleted: boolean;
      action: string;
      description: string | null;
    }[]
  }): AuditorProfileDomain {
    const permissions = auditorProfile.permissions.map(item => ({
      id: item.id,
      action: item.action,
      description: `${item.description == null ? '' : item.description}`,
      isDeleted: false
    }))
    return {
      id: auditorProfile.id,
      name: auditorProfile.name,
      permissionIds: auditorProfile.permissions ? auditorProfile.permissions.map(item => item.id) : [],
      permissions
    }
  }

  static toPrisma(auditorProfile: AuditorProfileDomain): AuditorProfilePrisma {
    return {
      id: auditorProfile.id,
      name: auditorProfile.name,
      createdAt: new Date(),
      updatedAt: new Date(),
      isDeleted: false
    }
  }
}