import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Neighborhood } from "@/domain/location/enterprise/neighborhood";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { INeighborhoodsRepository } from "../../repositories/neighborhood.repository";

interface DeleteNeighborhoodUseCaseRequest {
  id: string
}

type DeleteNeighborhoodUseCaseResponse = Either<
  ResourceNotFoundError,
  boolean
>

@Injectable()
export class DeleteNeighborhoodUseCase {
  constructor(
    private neighborhoodsRepository: INeighborhoodsRepository
  ) { }

  async execute({
    id
  }: DeleteNeighborhoodUseCaseRequest): Promise<DeleteNeighborhoodUseCaseResponse> {
    const neighborhood = await this.neighborhoodsRepository.delete(id)

    if (!neighborhood) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar o bairo para atualizar"))
    }

    return right(neighborhood);
  }
}
