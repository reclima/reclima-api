import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IAuditorsRepository } from "../../repositories/auditor.repository";
import { hash } from "bcryptjs";

interface AuditorResetPasswordUseCaseRequest {
  id: string
}

type AuditorResetPasswordUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class AuditorResetPasswordUseCase {
  constructor(
    private auditorsRepository: IAuditorsRepository
  ) { }

  async execute({
    id,
  }: AuditorResetPasswordUseCaseRequest): Promise<AuditorResetPasswordUseCaseResponse> {
    const exitAuditor = await this.auditorsRepository.findById(id)

    if (!exitAuditor) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar a provincia para atualizar"))
    }

    const password = await hash(exitAuditor.username, 8)

    await this.auditorsRepository.updatePassword(id, password);
    await this.auditorsRepository.updateFirstTime(id, true);

    return right(null);
  }
}
