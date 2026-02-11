import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Municipality } from "@/domain/location/enterprise/municipality";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IMunicipalitiesRepository } from "../../repositories/municipality.repository";

interface DeleteMunicipalityUseCaseRequest {
  id: string
}

type DeleteMunicipalityUseCaseResponse = Either<
  ResourceNotFoundError,
  boolean
>

@Injectable()
export class DeleteMunicipalityUseCase {
  constructor(
    private municipalitiesRepository: IMunicipalitiesRepository
  ) { }

  async execute({
    id
  }: DeleteMunicipalityUseCaseRequest): Promise<DeleteMunicipalityUseCaseResponse> {
    const municipality = await this.municipalitiesRepository.delete(id)

    if (!municipality) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar a provincia para atualizar"))
    }

    return right(municipality);
  }
}
