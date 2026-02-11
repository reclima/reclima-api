import { Pagination } from "@/core/repositories/pagination-params";
import { Permission } from "../../enterprise/permission";

export abstract class IPermissionRepository {
  abstract findById(permissionId: string): Promise<Permission | null>
  abstract delete(permissionId: string): Promise<boolean>
  abstract create(permission: Permission): Promise<void>
  abstract update(permission: Permission): Promise<void>
  abstract findAll(filters: {
    name: string,
    page: number,
    limit: number
    orderBy: 'asc' | 'desc'
  }): Promise<Pagination<Permission>>
}
