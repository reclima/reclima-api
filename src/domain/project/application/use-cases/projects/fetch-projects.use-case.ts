import {
  Either,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Project } from "@/domain/project/enterprise/project";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IProjectsRepository } from "../../repositories/project.repository";
import { Pagination } from "@/core/repositories/pagination-params";

interface FetchAllProjectUseCaseRequest {
  page: number;
  limit: number;
  name: string;
  code: string;
  orderBy: 'asc' | 'desc';
}

type FetchAllProjectUseCaseResponse = Either<
  ResourceNotFoundError,
  Pagination<Project>
>

@Injectable()
export class FetchAllProjectUseCase {
  constructor(
    private projectsRepository: IProjectsRepository
  ) { }

  async execute({
    name,
    limit,
    orderBy,
    code,
    page
  }: FetchAllProjectUseCaseRequest): Promise<FetchAllProjectUseCaseResponse> {
    const projectPagination = await this.projectsRepository.findAll({
      name,
      limit,
      code,
      orderBy,
      page
    })

    return right(projectPagination);
  }
}
