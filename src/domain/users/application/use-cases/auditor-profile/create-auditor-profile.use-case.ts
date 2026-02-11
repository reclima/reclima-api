import {
  Either,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IAuditorProfileRepository } from "../../repositories/auditor-profile.repository";
import { AuditorProfile } from "@/domain/users/enterprise/auditor-profile";

interface CreateAuditorProfileUseCaseRequest {
  name: string,
  permissionIds: string[]
}

type CreateAuditorProfileUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class CreateAuditorProfileUseCase {
  constructor(
    private auditorProfileRepository: IAuditorProfileRepository
  ) { }

  async execute({
    name,
    permissionIds
  }: CreateAuditorProfileUseCaseRequest):
    Promise<CreateAuditorProfileUseCaseResponse> {
    const auditorProfile = new AuditorProfile(
      randomUUID(),
      name,
      [],
      permissionIds
    )

    await this.auditorProfileRepository.create(auditorProfile);

    return right(null);
  }
}
