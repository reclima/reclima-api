import { Pagination } from "@/core/repositories/pagination-params";
import { Commune } from "../../enterprise/commune";

export abstract class ICommunesRepository {
  abstract delete(id: string): Promise<boolean>
  abstract findById(communeId: string): Promise<Commune | null>
  abstract findByName(name: string): Promise<Commune | null>
  abstract findAll(filters: {
    name: string,
    municipalityId: string,
    page: number,
    limit: number,
    orderBy: 'asc' | 'desc'
  }): Promise<Pagination<Commune>>
  abstract create(commune: Commune): Promise<void>
  abstract update(commune: Commune): Promise<void>
  abstract count(): Promise<number>
}
