import { Pagination } from "@/core/repositories/pagination-params";
import { Neighborhood } from "../../enterprise/neighborhood";

export abstract class INeighborhoodsRepository {
  abstract delete(id: string): Promise<boolean>
  abstract findById(neighborhoodId: string): Promise<Neighborhood | null>
  abstract findByName(name: string): Promise<Neighborhood | null>
  abstract findAll(filters: {
    name: string,
    communeId: string,
    page: number,
    limit: number,
    orderBy: 'asc' | 'desc'
  }): Promise<Pagination<Neighborhood>>
  abstract create(neighborhood: Neighborhood): Promise<void>
  abstract update(neighborhood: Neighborhood): Promise<void>
  abstract count(): Promise<number>
}
