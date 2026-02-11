import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Project } from "@/domain/project/enterprise/project";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IProjectsRepository } from "../../repositories/project.repository";

interface FetchProjectByIdUseCaseRequest {
  id: string
}

type FetchProjectByIdUseCaseResponse = Either<
  ResourceNotFoundError,
  Project | null
>

@Injectable()
export class FetchProjectByIdUseCase {
  constructor(
    private projectsRepository: IProjectsRepository
  ) { }

  async execute({
    id
  }: FetchProjectByIdUseCaseRequest): Promise<FetchProjectByIdUseCaseResponse> {
    const project = await this.projectsRepository.findById(id)

    if (!project) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar o projecto"))
    }

    return right(project);
  }
}
