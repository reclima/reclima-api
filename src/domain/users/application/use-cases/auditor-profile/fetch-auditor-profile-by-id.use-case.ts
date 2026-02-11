import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { Auditor } from "@/domain/project/enterprise/auditor";
import { IAuditorProfileRepository } from "../../repositories/auditor-profile.repository";
import { AuditorProfile } from "@/domain/users/enterprise/auditor-profile";

interface FetchAuditorProfileByIdUseCaseRequest {
  id: string
}

type FetchAuditorProfileByIdUseCaseResponse = Either<
  ResourceNotFoundError,
  AuditorProfile | null
>

@Injectable()
export class FetchAuditorProfileByIdUseCase {
  constructor(
    private auditorsRepository: IAuditorProfileRepository
  ) { }

  async execute({
    id
  }: FetchAuditorProfileByIdUseCaseRequest): Promise<FetchAuditorProfileByIdUseCaseResponse> {
    const auditor = await this.auditorsRepository.findById(id)

    if (!auditor) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar o auditoro"))
    }

    return right(auditor);
  }
}
