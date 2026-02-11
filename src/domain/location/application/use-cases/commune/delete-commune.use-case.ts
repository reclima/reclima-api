import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Commune } from "@/domain/location/enterprise/commune";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { ICommunesRepository } from "../../repositories/commune.repository";

interface DeleteCommuneUseCaseRequest {
  id: string
}

type DeleteCommuneUseCaseResponse = Either<
  ResourceNotFoundError,
  boolean
>

@Injectable()
export class DeleteCommuneUseCase {
  constructor(
    private communesRepository: ICommunesRepository
  ) { }

  async execute({
    id
  }: DeleteCommuneUseCaseRequest): Promise<DeleteCommuneUseCaseResponse> {
    const commune = await this.communesRepository.delete(id)

    if (!commune) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar a comuna para atualizar"))
    }

    return right(commune);
  }
}
