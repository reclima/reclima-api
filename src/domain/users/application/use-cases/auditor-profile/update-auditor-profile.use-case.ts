import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IAuditorProfileRepository } from "../../repositories/auditor-profile.repository";
import { AuditorProfile } from "@/domain/users/enterprise/auditor-profile";

interface UpdateAuditorProfileUseCaseRequest {
  id: string
  name: string,
  permissionIds: string[]
}

type UpdateAuditorProfileUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class UpdateAuditorProfileUseCase {
  constructor(
    private auditorsRepository: IAuditorProfileRepository
  ) { }

  async execute({
    id,
    name,
    permissionIds
  }: UpdateAuditorProfileUseCaseRequest): Promise<UpdateAuditorProfileUseCaseResponse> {
    const exitAuditor = await this.auditorsRepository.findById(id)

    if (!exitAuditor) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar a provincia para atualizar"))
    }

    const auditor = new AuditorProfile(
      exitAuditor.id,
      name,
      [],
      permissionIds
    )

    await this.auditorsRepository.update(auditor);

    return right(null);
  }
}
