import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IAuditorProfileRepository } from "../../repositories/auditor-profile.repository";

interface DeleteAuditorProfileUseCaseRequest {
  id: string
}

type DeleteAuditorProfileUseCaseResponse = Either<
  ResourceNotFoundError,
  boolean
>

@Injectable()
export class DeleteAuditorProfileUseCase {
  constructor(
    private auditorsRepository: IAuditorProfileRepository
  ) { }

  async execute({
    id
  }: DeleteAuditorProfileUseCaseRequest): Promise<DeleteAuditorProfileUseCaseResponse> {
    const auditor = await this.auditorsRepository.delete(id)

    if (!auditor) {
      return left(new ResourceNotFoundError("Não foi possivel eliminar o auditor"))
    }

    return right(auditor);
  }
}
