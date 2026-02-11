import { Pagination } from "@/core/repositories/pagination-params";
import { Province } from "../../enterprise/province";

export abstract class IProvincesRepository {
  abstract delete(id: string): Promise<boolean>
  abstract findById(provinceId: string): Promise<Province | null>
  abstract findByName(provinceId: string): Promise<Province | null>
  abstract findAll(filters: {
    name: string,
    page: number,
    limit: number,
    orderBy: 'asc' | 'desc'
  }): Promise<Pagination<Province>>
  abstract create(province: Province): Promise<void>
  abstract update(province: Province): Promise<void>
  abstract count(): Promise<number>
}
