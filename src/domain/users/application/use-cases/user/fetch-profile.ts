import { Either, left, right } from "@/core/either";
import { Injectable } from "@nestjs/common";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";

import { IAuditorsRepository } from "@/domain/project/application/repositories/auditor.repository";
import { Auditor } from "@/domain/project/enterprise/auditor";

interface FetchProfileUseCaseRequest {
  auditorId?: string
  username: string
}


type AuditorResponse = Omit<Auditor, "password">

type FetchProfileUseCaseResponse = Either<
  ResourceNotFoundError,
  {
    auditor: AuditorResponse
  }
>

@Injectable()
export class FetchProfileUseCase {
  constructor(
    private auditorRepository: IAuditorsRepository
  ) { }

  async execute({
    auditorId,
    username
  }: FetchProfileUseCaseRequest): Promise<FetchProfileUseCaseResponse> {
    const auditor = auditorId ? await this.auditorRepository.findById(auditorId) : await this.auditorRepository.findByUserName(username);

    if (!auditor) return left(new ResourceNotFoundError(""));

    return right({
      auditor: {
        createdAt: auditor.createdAt,
        email: auditor.email,
        firstName: auditor.firstName,
        id: auditor.id,
        isFirstTime: auditor.isFirstTime,
        lastName: auditor.lastName,
        listProjects: [],
        listProjectsId: [],
        phone: auditor.phone,
        position: auditor.position,
        profileId: auditor.profileId,
        profile: auditor.profile,
        username: auditor.username
      },
    });
  }
}
