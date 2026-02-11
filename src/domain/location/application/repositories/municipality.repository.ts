import { Pagination } from "@/core/repositories/pagination-params";
import { Municipality } from "../../enterprise/municipality";

export abstract class IMunicipalitiesRepository {
  abstract delete(id: string): Promise<boolean>
  abstract findById(municipalityId: string): Promise<Municipality | null>
  abstract findByName(name: string): Promise<Municipality | null>
  abstract findAll(filters: {
    name: string,
    provinceId: string,
    page: number,
    limit: number,
    orderBy: 'asc' | 'desc'
  }): Promise<Pagination<Municipality>>
  abstract create(municipality: Municipality): Promise<void>
  abstract update(municipality: Municipality): Promise<void>
  abstract count(): Promise<number>
}
