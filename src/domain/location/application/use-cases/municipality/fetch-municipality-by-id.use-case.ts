import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Municipality } from "@/domain/location/enterprise/municipality";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IMunicipalitiesRepository } from "../../repositories/municipality.repository";

interface FetchMunicipalityByIdUseCaseRequest {
  id: string
}

type FetchMunicipalityByIdUseCaseResponse = Either<
  ResourceNotFoundError,
  Municipality | null
>

@Injectable()
export class FetchMunicipalityByIdUseCase {
  constructor(
    private municipalitiesRepository: IMunicipalitiesRepository
  ) { }

  async execute({
    id
  }: FetchMunicipalityByIdUseCaseRequest): Promise<FetchMunicipalityByIdUseCaseResponse> {
    const municipality = await this.municipalitiesRepository.findById(id)

    if (!municipality) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar a provincia para atualizar"))
    }

    return right(municipality);
  }
}
