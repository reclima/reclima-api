import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IAuditorsRepository } from "../../repositories/auditor.repository";
import { AlreadyExistError } from "@/core/errors/errors/already-exist-error";
import { Auditor } from "@/domain/project/enterprise/auditor";

interface UpdateAuditorUseCaseRequest {
  id: string
  firstName: string
  lastName: string
  phone: string
  email: string
  position: string
  listProjectsId: string[]
}

type UpdateAuditorUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class UpdateAuditorUseCase {
  constructor(
    private auditorsRepository: IAuditorsRepository
  ) { }

  async execute({
    id,
    firstName,
    lastName,
    phone,
    email,
    position,
    listProjectsId
  }: UpdateAuditorUseCaseRequest): Promise<UpdateAuditorUseCaseResponse> {
    const exitAuditor = await this.auditorsRepository.findById(id)

    if (!exitAuditor) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar a provincia para atualizar"))
    }

    const auditor = new Auditor(
      exitAuditor.id,
      firstName,
      lastName,
      exitAuditor.profileId,
      phone,
      email,
      exitAuditor.username,
      exitAuditor.password,
      exitAuditor.isFirstTime,
      new Date(),
      position,
      listProjectsId,
      [],
      exitAuditor.profile
    )

    await this.auditorsRepository.update(auditor);

    return right(null);
  }
}
