import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";

import { Project } from "@/domain/project/enterprise/project";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { AlreadyExistError } from "@/core/errors/errors/already-exist-error";
import { IProjectsRepository } from "../../repositories/project.repository";

interface AddProjectUseCaseRequest {
  code: string
  name: string
  auditor: string
  contractor: string
  characteristics: string
  startDate: Date
  endDate: Date
  listNeighborhoodId: string[]
}

type AddProjectUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class AddProjectUseCase {
  constructor(
    private projectsRepository: IProjectsRepository
  ) { }

  async execute({
    code,
    name,
    contractor,
    characteristics,
    startDate,
    endDate,
    auditor,
    listNeighborhoodId
  }: AddProjectUseCaseRequest): Promise<AddProjectUseCaseResponse> {
    const exitProject = await this.projectsRepository.findByName(name)

    if (exitProject) {
      return left(new AlreadyExistError("Já existe uma projecto com este nome"))
    }

    const project = new Project(
      randomUUID(), 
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

    await this.projectsRepository.create(project);

    return right(null);
  }
}
