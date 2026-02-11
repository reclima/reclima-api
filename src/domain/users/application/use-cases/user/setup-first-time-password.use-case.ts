import { Either, left, right } from "@/core/either";
import { Injectable } from "@nestjs/common";
import { hash } from "bcryptjs";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IAuditorsRepository } from "@/domain/project/application/repositories/auditor.repository";

interface SetupFirstTimePasswordUseCaseRequest {
  userId: string
  password: string
}

type SetupFirstTimePasswordUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class SetupFirstTimePasswordUseCase {
  constructor(
    private auditorsRepository: IAuditorsRepository,
  ) { }

  async execute({
    userId,
    password
  }: SetupFirstTimePasswordUseCaseRequest): Promise<SetupFirstTimePasswordUseCaseResponse> {
    const auditor = await this.auditorsRepository.findById(userId)

    if (!auditor) {
      return left(new ResourceNotFoundError("Auditor não encontrado"))
    }

    const newPassword = await hash(password, 8)

    await this.auditorsRepository.updateFirstTime(userId, false);
    await this.auditorsRepository.updatePassword(userId, newPassword);

    return right(null);
  }

}
