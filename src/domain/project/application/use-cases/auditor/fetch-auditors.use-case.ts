import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IAuditorsRepository } from "../../repositories/auditor.repository";
import { Pagination } from "@/core/repositories/pagination-params";
import { Auditor } from "@/domain/project/enterprise/auditor";

interface FetchAllAuditorUseCaseRequest {
  page: number;
  limit: number;
  name: string;
  orderBy: 'asc' | 'desc';
  email: string
  phone: string
  username: string
  projectId: string
}

type FetchAllAuditorUseCaseResponse = Either<
  ResourceNotFoundError,
  Pagination<Auditor>
>

@Injectable()
export class FetchAllAuditorUseCase {
  constructor(
    private auditorsRepository: IAuditorsRepository
  ) { }

  async execute({
    name,
    limit,
    orderBy,
    email,
    phone,
    username,
    page,
    projectId
  }: FetchAllAuditorUseCaseRequest): Promise<FetchAllAuditorUseCaseResponse> {
    const auditorPagination = await this.auditorsRepository.findAll({
      name,
      limit,
      orderBy,
      page,
      email,
      phone,
      username,
      projectId
    })

    return right(auditorPagination);
  }
}
