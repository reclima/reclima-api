import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Commune } from "@/domain/location/enterprise/commune";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { ICommunesRepository } from "../../repositories/commune.repository";

interface FetchCommuneByIdUseCaseRequest {
  id: string
}

type FetchCommuneByIdUseCaseResponse = Either<
  ResourceNotFoundError,
  Commune | null
>

@Injectable()
export class FetchCommuneByIdUseCase {
  constructor(
    private communesRepository: ICommunesRepository
  ) { }

  async execute({
    id
  }: FetchCommuneByIdUseCaseRequest): Promise<FetchCommuneByIdUseCaseResponse> {
    const commune = await this.communesRepository.findById(id)

    if (!commune) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar a comuna para atualizar"))
    }

    return right(commune);
  }
}
