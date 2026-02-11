import { Either, left, right } from "@/core/either";
import { Injectable } from "@nestjs/common";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { hash } from "bcryptjs";
import { IAuditorsRepository } from "@/domain/project/application/repositories/auditor.repository";

interface ResetUserPasswordUseCaseRequest {
  id: string
}

type ResetUserPasswordUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class ResetUserPasswordUseCase {
  constructor(
      private auditorsRepository: IAuditorsRepository,
  ) { }

  async execute({
    id
  }: ResetUserPasswordUseCaseRequest): Promise<ResetUserPasswordUseCaseResponse> {
    const auditor = await this.auditorsRepository.findById(id)

    if (!auditor) {
      return left(new ResourceNotFoundError("Auditor não encontrado"))
    }

    const password = await hash(auditor?.username, 8)

    await this.auditorsRepository.updateFirstTime(id, true);
    await this.auditorsRepository.updatePassword(id, password);

    return right(null);
  }
}
