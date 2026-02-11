import {
  Either,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { Pagination } from "@/core/repositories/pagination-params";

import { IAuditorProfileRepository } from "../../repositories/auditor-profile.repository";
import { AuditorProfile } from "@/domain/users/enterprise/auditor-profile";

interface FetchAuditorProfilesUseCaseRequest {
  page: number;
  limit: number;
  name: string;
  orderBy: 'asc' | 'desc';
}

type FetchAuditorProfilesUseCaseResponse = Either<
  ResourceNotFoundError,
  Pagination<AuditorProfile>
>

@Injectable()
export class FetchAuditorProfilesUseCase {
  constructor(
    private auditorsRepository: IAuditorProfileRepository
  ) { }

  async execute({
    name,
    limit,
    orderBy,
    page,
  }: FetchAuditorProfilesUseCaseRequest): Promise<FetchAuditorProfilesUseCaseResponse> {
    const auditorPagination = await this.auditorsRepository.findAll({
      name,
      limit,
      orderBy,
      page,
    })

    return right(auditorPagination);
  }
}
