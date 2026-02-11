import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Project } from "@/domain/project/enterprise/project";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IProjectsRepository } from "../../repositories/project.repository";
import { AlreadyExistError } from "@/core/errors/errors/already-exist-error";

interface UpdateProjectUseCaseRequest {
  id: string
  code: string
  name: string
  auditor: string
  contractor: string
  characteristics: string
  startDate: Date
  endDate: Date
  listNeighborhoodId: string[]
}

type UpdateProjectUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class UpdateProjectUseCase {
  constructor(
    private projectsRepository: IProjectsRepository
  ) { }

  async execute({
    id,
    name,
    auditor,
    characteristics,
    code,
    contractor,
    endDate,
    startDate,
    listNeighborhoodId
  }: UpdateProjectUseCaseRequest): Promise<UpdateProjectUseCaseResponse> {
    const exitProject = await this.projectsRepository.findById(id)
    console.log("dados do exitProject: ", exitProject)
    if (!exitProject) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar a provincia para atualizar"))
    }
    const exitWithProjectName = await this.projectsRepository.findByName(name)
    if (exitWithProjectName && exitWithProjectName.id != id) {
      return left(new AlreadyExistError("Já existe uma provincia com este nome"))
    }

    const project = new Project(
      exitProject.id,
      name,
      code,
      auditor,
      contractor,
      characteristics,
      startDate,
      endDate,
      listNeighborhoodId,
      []
    )

    await this.projectsRepository.update(project);

    return right(null);
  }
}
