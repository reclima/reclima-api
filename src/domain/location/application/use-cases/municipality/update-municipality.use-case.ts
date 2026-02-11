import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Municipality } from "@/domain/location/enterprise/municipality";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IMunicipalitiesRepository } from "../../repositories/municipality.repository";
import { AlreadyExistError } from "@/core/errors/errors/already-exist-error";

interface UpdateMunicipalityUseCaseRequest {
  id: string
  name: string
}

type UpdateMunicipalityUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class UpdateMunicipalityUseCase {
  constructor(
    private municipalitiesRepository: IMunicipalitiesRepository
  ) { }

  async execute({
    id,
    name,

  }: UpdateMunicipalityUseCaseRequest): Promise<UpdateMunicipalityUseCaseResponse> {
    const exitMunicipality = await this.municipalitiesRepository.findById(id)

    if (!exitMunicipality) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar a provincia para atualizar"))
    }

    const exitMunicipalityWithSameName = await this.municipalitiesRepository.findByName(name)

    if (exitMunicipalityWithSameName && exitMunicipalityWithSameName.id != id) {
      return left(new AlreadyExistError("Já existe um municipio com este nome"))
    }

    const municipality = new Municipality(exitMunicipality.id, name, exitMunicipality.provinceId, null as any)

    await this.municipalitiesRepository.update(municipality);

    return right(null);
  }
}
