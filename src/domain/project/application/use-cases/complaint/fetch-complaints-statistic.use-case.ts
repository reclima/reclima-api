import {
  Either,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { PrismaService } from "@/infra/database/prisma/prisma.service";

type FetchComplaintStatisticsUseCaseResponse = Either<
  ResourceNotFoundError,
  {
    data: {
      notSolved: number
      forwarded: number
      solved: number
      resolutionTime: number
      complainsByDay: { days: string[], total: number[] }
    }
  }
>

@Injectable()
export class FetchComplaintStatisticsUseCase {
  constructor(
    private prismaService: PrismaService
  ) { }

  async execute({ projectId }: { projectId: string }): Promise<FetchComplaintStatisticsUseCaseResponse> {

    const totalNotSolved = await this.prismaService.complaint.count({
      where: {
        status: 'NotSolved',
        projectId: {
          contains: `${projectId}`,
          mode: 'insensitive'
        }
      }
    })
    const totalForwarded = await this.prismaService.complaint.count({
      where: {
        status: 'Forwarded',
        projectId: {
          contains: `${projectId}`,
          mode: 'insensitive'
        }
      }
    })
    const totalSolved = await this.prismaService.complaint.count({
      where: {
        status: 'Solved',
        projectId: {
          contains: `${projectId}`,
          mode: 'insensitive'
        }
      }
    })
    const totalInResolutionTime = await this.prismaService.complaint.count({
      where: {
        status: 'ResolutionTime',
        projectId: {
          contains: `${projectId}`,
          mode: 'insensitive'
        }
      }
    })

    const today = new Date();
    const sevenDaysBefore = new Date();
    sevenDaysBefore.setDate(today.getDate() - 7);

    const complainsByDay: { days: string[], total: number[] } = { days: [], total: [] };
    const weekDays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

    for (let i = 6; i >= 0; i--) {
      const day = new Date(sevenDaysBefore);
      day.setDate(day.getDate() + i);
      const dayName = weekDays[day.getDay()];

      const count = await this.prismaService.complaint.count({
        where: {
          createdAt: {
            gte: day,
            lt: new Date(day),
          },
        },
      });

      complainsByDay.total.push(count);
      complainsByDay.days.push(dayName);
    }

    return right({
      data: {
        forwarded: totalForwarded,
        notSolved: totalNotSolved,
        resolutionTime: totalInResolutionTime,
        solved: totalSolved,
        complainsByDay
      }
    });
  }
}
