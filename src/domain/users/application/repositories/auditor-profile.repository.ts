import { Pagination } from "@/core/repositories/pagination-params";
import { AuditorProfile } from "../../enterprise/auditor-profile";

export abstract class IAuditorProfileRepository {
  abstract findById(auditorId: string): Promise<AuditorProfile | null>
  abstract delete(auditorId: string): Promise<boolean>
    abstract findAll(filters: {
      name: string,
      page: number,
      limit: number
      orderBy: 'asc' | 'desc'
    }): Promise<Pagination<AuditorProfile>>
  abstract create(auditorProfile: AuditorProfile): Promise<void>
  abstract update(auditorProfile: AuditorProfile): Promise<void>
}
