import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { ICommunesRepository } from "../../repositories/commune.repository";
import { Commune } from "@/domain/location/enterprise/commune";
import { AlreadyExistError } from "@/core/errors/errors/already-exist-error";

interface AddCommuneUseCaseRequest {
  name: string
  municipalityId: string
}

type AddCommuneUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class AddCommuneUseCase {
  constructor(
    private communesRepository: ICommunesRepository
  ) { }

  async execute({
    name,
    municipalityId
  }: AddCommuneUseCaseRequest): Promise<AddCommuneUseCaseResponse> {
    const exitCommune = await this.communesRepository.findByName(name)

    if (exitCommune) {
      return left(new AlreadyExistError("Já existe uma comuna com este nome"))
    }

    const commune = new Commune(randomUUID(), name, municipalityId, null as any)

    await this.communesRepository.create(commune);

    return right(null);
  }
}
