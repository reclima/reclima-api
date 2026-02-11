import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IAuditorsRepository } from "../../repositories/auditor.repository";
import { Auditor } from "@/domain/project/enterprise/auditor";

interface FetchAuditorByIdUseCaseRequest {
  id: string
}

type FetchAuditorByIdUseCaseResponse = Either<
  ResourceNotFoundError,
  Auditor | null
>

@Injectable()
export class FetchAuditorByIdUseCase {
  constructor(
    private auditorsRepository: IAuditorsRepository
  ) { }

  async execute({
    id
  }: FetchAuditorByIdUseCaseRequest): Promise<FetchAuditorByIdUseCaseResponse> {
    const auditor = await this.auditorsRepository.findById(id)

    if (!auditor) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar o auditoro"))
    }

    return right(auditor);
  }
}
