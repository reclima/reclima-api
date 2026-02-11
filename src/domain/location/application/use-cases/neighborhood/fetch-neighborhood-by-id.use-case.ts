import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Neighborhood } from "@/domain/location/enterprise/neighborhood";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { INeighborhoodsRepository } from "../../repositories/neighborhood.repository";

interface FetchNeighborhoodByIdUseCaseRequest {
  id: string
}

type FetchNeighborhoodByIdUseCaseResponse = Either<
  ResourceNotFoundError,
  Neighborhood | null
>

@Injectable()
export class FetchNeighborhoodByIdUseCase {
  constructor(
    private neighborhoodsRepository: INeighborhoodsRepository
  ) { }

  async execute({
    id
  }: FetchNeighborhoodByIdUseCaseRequest): Promise<FetchNeighborhoodByIdUseCaseResponse> {
    const neighborhood = await this.neighborhoodsRepository.findById(id)

    if (!neighborhood) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar o bairo para atualizar"))
    }

    return right(neighborhood);
  }
}
