import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";
import { hash } from "bcryptjs";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";

import { IAuditorsRepository } from "../../repositories/auditor.repository";
import { Auditor, AuditorRole } from "@/domain/project/enterprise/auditor";
import { GenerateUniqueUsernameUseCase } from "./create-user-name.use-case";

interface AddAuditorUseCaseRequest {
  firstName: string,
  lastName: string,
  profileId: string,
  phone: string,
  email: string,
  position: string
  listProjectsId: string[]
}

type AddAuditorUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class AddAuditorUseCase {
  constructor(
    private auditorsRepository: IAuditorsRepository,
    private generateUniqueUsernameUseCase: GenerateUniqueUsernameUseCase
  ) { }

  async execute({
    email,
    firstName,
    lastName,
    phone,
    profileId,
    position,
    listProjectsId,
  }: AddAuditorUseCaseRequest): Promise<AddAuditorUseCaseResponse> {
    const username = await this.generateUniqueUsernameUseCase.execute(firstName, lastName)

    const password = await hash(username, 8)

    const auditor = new Auditor(
      randomUUID(),
      firstName,
      lastName,
      profileId,
      phone,
      email,
      username,
      password,
      true,
      new Date(),
      position,
      listProjectsId,
      [],
      undefined
    )

    await this.auditorsRepository.create(auditor);

    return right(null);
  }
}
