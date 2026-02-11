import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { INeighborhoodsRepository } from "../../repositories/neighborhood.repository";
import { Neighborhood } from "@/domain/location/enterprise/neighborhood";
import { AlreadyExistError } from "@/core/errors/errors/already-exist-error";

interface AddNeighborhoodUseCaseRequest {
  name: string
  communeId: string
} 

type AddNeighborhoodUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class AddNeighborhoodUseCase {
  constructor(
    private neighborhoodsRepository: INeighborhoodsRepository
  ) { }

  async execute({
    name,
    communeId
  }: AddNeighborhoodUseCaseRequest): Promise<AddNeighborhoodUseCaseResponse> {
    const exitNeighborhood = await this.neighborhoodsRepository.findByName(name)

    if (exitNeighborhood) {
      return left(new AlreadyExistError("Já existe um bairo com este nome"))
    }

    const neighborhood = new Neighborhood(randomUUID(), name, communeId, null as any)

    await this.neighborhoodsRepository.create(neighborhood);

    return right(null);
  }
}
