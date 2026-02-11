import { Pagination } from "@/core/repositories/pagination-params";
import { Auditor } from "../../enterprise/auditor";

export abstract class IAuditorsRepository {
  abstract delete(id: string): Promise<boolean>
  abstract findById(auditorId: string): Promise<Auditor | null>
  abstract updatePassword(auditorId: string, password: string): Promise<boolean>
  abstract updateFirstTime(auditorId: string, isFirstTime: boolean): Promise<boolean>
  abstract findByUserName(username: string): Promise<Auditor | null>
  abstract findByEmail(email: string): Promise<Auditor | null>
  abstract findAll(filters: {
    name: string,
    phone: string,
    email: string,
    username: string
    page: number,
    limit: number,
    projectId: string
    orderBy: 'asc' | 'desc'
  }): Promise<Pagination<Auditor>>
  abstract create(auditor: Auditor): Promise<void>
  abstract update(auditor: Auditor): Promise<void>

}
