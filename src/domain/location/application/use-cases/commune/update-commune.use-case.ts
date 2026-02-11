import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Commune } from "@/domain/location/enterprise/commune";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { ICommunesRepository } from "../../repositories/commune.repository";
import { AlreadyExistError } from "@/core/errors/errors/already-exist-error";

interface UpdateCommuneUseCaseRequest {
  id: string
  name: string
}

type UpdateCommuneUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class UpdateCommuneUseCase {
  constructor(
    private communesRepository: ICommunesRepository
  ) { }

  async execute({
    id,
    name,

  }: UpdateCommuneUseCaseRequest): Promise<UpdateCommuneUseCaseResponse> {
    const exitCommune = await this.communesRepository.findById(id)

    if (!exitCommune) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar a provincia para atualizar"))
    }

    const exitCommuneWithSameName = await this.communesRepository.findByName(name)

    if (exitCommuneWithSameName && exitCommuneWithSameName.id != id) {
      return left(new AlreadyExistError("Já existe um municipio com este nome"))
    }

    const commune = new Commune(exitCommune.id, name, exitCommune.municipalityId, null as any)

    await this.communesRepository.update(commune);

    return right(null);
  }
}
