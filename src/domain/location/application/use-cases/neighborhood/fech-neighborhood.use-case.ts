import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Neighborhood } from "@/domain/location/enterprise/neighborhood";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { INeighborhoodsRepository } from "../../repositories/neighborhood.repository";
import { Pagination } from "@/core/repositories/pagination-params";

interface FetchAllNeighborhoodUseCaseRequest {
  page: number;
  limit: number;
  name: string;
  communeId: string
  orderBy: 'asc' | 'desc';
}

type FetchAllNeighborhoodUseCaseResponse = Either<
  ResourceNotFoundError,
  Pagination<Neighborhood>
>

@Injectable()
export class FetchAllNeighborhoodUseCase {
  constructor(
    private neighborhoodsRepository: INeighborhoodsRepository
  ) { }

  async execute({
    name,
    limit,
    orderBy,
    page,
    communeId
  }: FetchAllNeighborhoodUseCaseRequest): Promise<FetchAllNeighborhoodUseCaseResponse> {
    const neighborhoodPagination = await this.neighborhoodsRepository.findAll({
      name,
      limit,
      orderBy,
      page,
      communeId
    })

    return right(neighborhoodPagination);
  }
}
