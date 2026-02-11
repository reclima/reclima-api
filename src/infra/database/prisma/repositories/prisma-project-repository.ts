import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Project } from '@/domain/project/enterprise/project';
import { IProjectsRepository } from '@/domain/project/application/repositories/project.repository';
import { Pagination } from '@/core/repositories/pagination-params';
import { PrismaProjectMapper } from '../mappers/prisma-project-mapper';
import { Prisma } from '@prisma/client';

@Injectable()
export class PrismaProjectRepository implements IProjectsRepository {
  constructor(private prisma: PrismaService) { }
  
  async delete(id: string): Promise<boolean> {
    const total = await this.prisma.project.updateMany({
      where: {
        id
      },
      data: {
        isDeleted: true
      }
    })

    return total.count != 0
  }

  async findByCode(code: string): Promise<Project | null> {
    const project = await this.prisma.project.findFirst({
      where: {
        code: {
          equals: code,
          mode: 'insensitive'
        },
        isDeleted: false
      },
      include: {
        listNeighborhood: {
          include: {
            commune: {
              include: {
                municipality: {
                  include: {
                    province: true
                  }
                }
              }
            }
          }
        },
        _count: {
          select: {
            complaints: true
          }
        }
      }
    })

    if (!project) return null

    return PrismaProjectMapper.toDomain(project)
  }

  async findByName(name: string): Promise<Project | null> {
    const project = await this.prisma.project.findFirst({
      where: {
        name: {
          equals: name,
          mode: 'insensitive'
        },
        isDeleted: false
      },
      include: {
        listNeighborhood: true,
        _count: {
          select: {
            complaints: true
          }
        }
      }
    })

    if (!project) return null

    return PrismaProjectMapper.toDomain(project)
  }

  async findById(projectId: string): Promise<Project | null> {
    const project = await this.prisma.project.findFirst({
      where: {
        id: projectId,
        isDeleted: false
      },
      include: {
        listNeighborhood: {
          include: {
            commune: {
              include: {
                municipality: {
                  include: {
                    province: true
                  }
                }
              }
            }
          }
        },
        _count: {
          select: {
            complaints: true
          }
        }
      }
    })

    if (!project) return null

    return PrismaProjectMapper.toDomain(project)
  }

  async findAll({
    limit,
    name,
    orderBy,
    page
  }: {
    name: string,
    page: number,
    limit: number,
    orderBy: 'asc' | 'desc'
  }): Promise<Pagination<Project>> {
    const skip = (page - 1) * limit;

    const whereClause: Prisma.ProjectWhereInput = name
      ? {
        name: {
          contains: name,
          mode: 'insensitive',
        },
      }
      : {};

    whereClause.isDeleted = false
    const orderClause = {
      name: orderBy,
    };

    const [projects, totalCount] = await Promise.all([
      this.prisma.project.findMany({
        where: whereClause,
        skip: skip,
        take: limit,
        orderBy: orderClause,
        include: {
          listNeighborhood: {
            include: {
              commune: {
                include: {
                  municipality: {
                    include: {
                      province: true
                    }
                  }
                }
              }
            }
          },
          _count: {
            select: {
              complaints: true
            }
          }
        }
      }),
      this.prisma.project.count({ where: whereClause }),
    ]);

    const lastPage = Math.ceil(totalCount / limit);
    const next = page < lastPage ? page + 1 : 0;
    const prev = page > 1 ? page - 1 : 0;

    const responseProjects = projects.map(item => PrismaProjectMapper.toDomain(item))

    return {
      data: responseProjects,
      meta: {
        currentPage: page,
        lastPage: lastPage,
        next: next,
        prev: prev,
        perPage: limit,
        total: totalCount,
      }
    }
  }

  async create(project: Project): Promise<void> {
    const projectToCreate = PrismaProjectMapper.toPrisma(project)

    await this.prisma.project.create({
      data: {
        ...projectToCreate,
        listNeighborhood: {
          connect: project.listNeighborhoodId.map(item => ({
            id: item
          }))
        }
      }
    })
  }

  async update(project: Project): Promise<void> {
    const projectToUpdate = PrismaProjectMapper.toPrisma(project)

    await this.prisma.project.update({
      data: {
        ...projectToUpdate,
        listNeighborhood: {
          connect: project.listNeighborhoodId.map(item => ({
            id: item
          }))
        }
      },
      where: {
        id: projectToUpdate.id
      }
    })
  }

}
