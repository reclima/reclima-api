import { Permission } from "@/domain/users/enterprise/permission";
import { Permission as PermissionPrisma } from "@prisma/client";

export class PrismaPermissionMapper {
  static toDomain(permission: PermissionPrisma): Permission {
    return {
      id: permission.id,
      action: permission.action,
      description: permission.description!
    }
  }

  static toPrisma(permission: Permission): PermissionPrisma {
    return {
      id: permission.id,
      action: permission.action,
      description: permission.description,
      isDeleted: false
    }
  }
}