import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IMunicipalitiesRepository } from "../../repositories/municipality.repository";
import { Municipality } from "@/domain/location/enterprise/municipality";
import { AlreadyExistError } from "@/core/errors/errors/already-exist-error";

interface AddMunicipalityUseCaseRequest {
  name: string
  provinceId: string
}

type AddMunicipalityUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class AddMunicipalityUseCase {
  constructor(
    private municipalitiesRepository: IMunicipalitiesRepository
  ) { }

  async execute({
    name,
    provinceId
  }: AddMunicipalityUseCaseRequest): Promise<AddMunicipalityUseCaseResponse> {
    const exitMunicipality = await this.municipalitiesRepository.findByName(name)

    if (exitMunicipality) {
      return left(new AlreadyExistError("Já existe um municipio com este nome"))
    }

    const municipality = new Municipality(randomUUID(), name, provinceId, null as any)

    await this.municipalitiesRepository.create(municipality);

    return right(null);
  }
}
