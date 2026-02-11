import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IAuditorsRepository } from "../../repositories/auditor.repository";
import { Auditor } from "@/domain/project/enterprise/auditor";

interface DeleteAuditorUseCaseRequest {
  id: string
}

type DeleteAuditorUseCaseResponse = Either<
  ResourceNotFoundError,
  boolean
>

@Injectable()
export class DeleteAuditorUseCase {
  constructor(
    private auditorsRepository: IAuditorsRepository
  ) { }

  async execute({
    id
  }: DeleteAuditorUseCaseRequest): Promise<DeleteAuditorUseCaseResponse> {
    const auditor = await this.auditorsRepository.delete(id)

    if (!auditor) {
      return left(new ResourceNotFoundError("Não foi possivel eliminar o auditor"))
    }

    return right(auditor);
  }
}
