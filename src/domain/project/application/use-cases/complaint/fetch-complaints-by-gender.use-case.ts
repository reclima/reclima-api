import {
  Either,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { PrismaService } from "@/infra/database/prisma/prisma.service";

type FetchComplaintsByGenderUseCaseResponse = Either<
  ResourceNotFoundError,
  {
    data: { projectId: string[], project: string[], totalMale: number[], totalFame: number[] }
  }
>

@Injectable()
export class FetchComplaintsByGenderUseCase {
  constructor(
    private prismaService: PrismaService
  ) { }

  async execute(): Promise<FetchComplaintsByGenderUseCaseResponse> {
    const projects = await this.prismaService.project.findMany();
    let result: { projectId: string[], project: string[], totalMale: number[], totalFame: number[] } = {
      project: [],
      projectId: [],
      totalFame: [],
      totalMale: []
    }

    for (let i = 0; i < projects.length; i++) {
      const totalMale = await this.prismaService.complaint.count({
        where: {
          gender: 'Masculino',
          projectId: projects[i].id
        }
      })
      const totalFamale = await this.prismaService.complaint.count({
        where: {
          gender: 'Femenino',
          projectId: projects[i].id
        }
      })

      result.project.push(projects[i].code + ' ' + projects[i].name)
      result.projectId.push(projects[i].id)
      result.totalFame.push(totalFamale)
      result.totalMale.push(totalMale)
    }

    return right({ data: result });
  }
}
