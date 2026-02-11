import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Neighborhood } from "@/domain/location/enterprise/neighborhood";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { INeighborhoodsRepository } from "../../repositories/neighborhood.repository";
import { AlreadyExistError } from "@/core/errors/errors/already-exist-error";

interface UpdateNeighborhoodUseCaseRequest {
  id: string
  name: string
}

type UpdateNeighborhoodUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class UpdateNeighborhoodUseCase {
  constructor(
    private neighborhoodsRepository: INeighborhoodsRepository
  ) { }

  async execute({
    id,
    name,

  }: UpdateNeighborhoodUseCaseRequest): Promise<UpdateNeighborhoodUseCaseResponse> {
    const exitNeighborhood = await this.neighborhoodsRepository.findById(id)

    if (!exitNeighborhood) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar a provincia para atualizar"))
    }

    const exitNeighborhoodWithSameName = await this.neighborhoodsRepository.findByName(name)

    if (exitNeighborhoodWithSameName && exitNeighborhoodWithSameName.id != id) {
      return left(new AlreadyExistError("Já existe um municipio com este nome"))
    }

    const neighborhood = new Neighborhood(exitNeighborhood.id, name, exitNeighborhood.communeId, exitNeighborhood.commune)

    await this.neighborhoodsRepository.update(neighborhood);

    return right(null);
  }
}
