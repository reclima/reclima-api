import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IProjectsRepository } from "../../repositories/project.repository";

interface DeleteProjectUseCaseRequest {
  id: string
}

type DeleteProjectUseCaseResponse = Either<
  ResourceNotFoundError,
  boolean
>

@Injectable()
export class DeleteProjectUseCase {
  constructor(
    private projectsRepository: IProjectsRepository
  ) { }

  async execute({
    id
  }: DeleteProjectUseCaseRequest): Promise<DeleteProjectUseCaseResponse> {
    const auditor = await this.projectsRepository.delete(id)
    
    if (!auditor) {
      return left(new ResourceNotFoundError("Não foi possivel eliminar o projecto"))
    }

    return right(auditor);
  }
}
