import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { PrismaService } from "@/infra/database/prisma/prisma.service";

type FetchAllComplaintStatisticUseCaseResponse = Either<
  ResourceNotFoundError,
  {
    data: {
      notSolved: number
      forwarded: number
      solved: number
      resolutionTime: number
      complainsByDay: { days: string[], total: number[] }
      channel: { name: string, value: number }[]
      categories: { name: string, value: number }[]
      users: { name: string, value: number }[]
      gender: { name: string, value: number }[]
    }
  }
>

@Injectable()
export class FetchAllComplaintStatisticUseCase {
  constructor(
    private prismaService: PrismaService
  ) { }

  async execute({ username }: { username: string }): Promise<FetchAllComplaintStatisticUseCaseResponse> {
    const user = await this.prismaService.auditor.findFirst({
      where: {
        username
      }
    })

    if (!user) {
      return left(new ResourceNotFoundError("Utilizador não encontrado"))
    }

    const projects = await this.prismaService.project.findMany({
      where: {
        listAuditors: {
          some: {
            id: user.id
          }
        }
      }
    })

    // buscar saber se tem permissao para ver todos os projectos
    const hasPermission = await this.prismaService.profile.count({
      where: {
        id: user.profileId,
        /* permissions: {
          some: {
            action: 'Ver',
            description: 'Todos Projectos'
          }
        } */
      }
    })
    console.log("dados do permission: ", hasPermission, user)
    // primeiro tenho de saber se ele tem permissao de ver todos os projectos
    // se sim pode buscar todos
    // se não so pode buscar os dados dos proejctos que esta cadastrado

    const totalNotSolved = await this.prismaService.complaint.count({
      where: {
        status: 'NotSolved',

      }
    })
    const totalForwarded = await this.prismaService.complaint.count({
      where: {
        status: 'Forwarded',
/*         project: user.role != 'Super' && user.role != 'Supervisor' ? {
          listAuditors: {
            some: {
              username,
            },
          },
        } : {} */
      }
    })
    const totalSolved = await this.prismaService.complaint.count({
      where: {
        status: 'Solved',
/*         project: user.role != 'Super' && user.role != 'Supervisor' ? {
          listAuditors: {
            some: {
              username,
            },
          },
        } : {} */
      }
    })
    const totalInResolutionTime = await this.prismaService.complaint.count({
      where: {
        status: 'ResolutionTime',
/*         project: user.role != 'Super' && user.role != 'Supervisor' ? {
          listAuditors: {
            some: {
              username,
            },
          },
        } : {} */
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
/*           project: user.role != 'Super' && user.role != 'Supervisor' ? {
            listAuditors: {
              some: {
                username,
              },
            },
          } : {} */
        },
      });

      complainsByDay.total.push(count);
      complainsByDay.days.push(dayName);
    }
    const categories = await this.prismaService.complaint.groupBy({
      by: ['category'],
      _count: {
        category: true,
      },
      where: {
/*         project: user.role != 'Super' && user.role != 'Supervisor' ? {
          listAuditors: {
            some: {
              username,
            },
          },
        } : {} */
      }
    });

    const responseCategories = categories.map((category) => ({
      name: category.category,
      value: category._count.category,
    }));

    const channels = await this.prismaService.complaint.groupBy({
      by: ['channel'],
      _count: {
        channel: true,
      },
      where: {
/*         project: user.role != 'Super' && user.role != 'Supervisor' ? {
          listAuditors: {
            some: {
              username,
            },
          },
        } : {} */
      }
    });

    const responseChannel = channels.map((channel) => ({
      name: channel.channel,
      value: channel._count.channel,
    }));


    const usersOrLocations = await this.prismaService.complaint.groupBy({
      by: ['username'],
      _count: {
        username: true,
      },
      where: {
/*         project: user.role != 'Super' && user.role != 'Supervisor' ? {
          listAuditors: {
            some: {
              username,
            },
          },
        } : {} */
      }
    });

    const responseUsers = usersOrLocations.map((userOrLocation) => ({
      name: userOrLocation.username,
      value: userOrLocation._count.username,
    }));

    const genders = await this.prismaService.complaint.groupBy({
      by: ['gender'],
      _count: {
        gender: true,
      },
      where: {
/*         project: user.role != 'Super' && user.role != 'Supervisor' ? {
          listAuditors: {
            some: {
              username,
            },
          },
        } : {} */
      }
    });

    const responseGenders = genders.map((gender) => ({
      name: gender.gender,
      value: gender._count.gender,
    }));

    return right({
      data: {
        forwarded: totalForwarded,
        notSolved: totalNotSolved,
        resolutionTime: totalInResolutionTime,
        solved: totalSolved,
        complainsByDay,
        categories: responseCategories,
        channel: responseChannel,
        users: responseUsers,
        gender: responseGenders
      }
    });
  }
}
