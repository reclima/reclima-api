import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Pagination } from '@/core/repositories/pagination-params';
import { PrismaAuditorMapper } from '../mappers/prisma-auditor-mapper';
import { Prisma } from '@prisma/client';
import { IAuditorsRepository } from '@/domain/project/application/repositories/auditor.repository';
import { Auditor } from '@/domain/project/enterprise/auditor';

@Injectable()
export class PrismaAuditorRepository implements IAuditorsRepository {
  constructor(private prisma: PrismaService) { }

  async delete(id: string): Promise<boolean> {
    const total = await this.prisma.auditor.updateMany({
      where: {
        id
      },
      data: {
        isDeleted: true
      }
    })

    return total.count != 0
  }

  async updatePassword(auditorId: string, password: string): Promise<boolean> {
    await this.prisma.auditor.update({
      where: {
        id: auditorId
      },
      data: {
        password
      }
    })

    return true
  }

  async updateFirstTime(auditorId: string, isFirstTime: boolean): Promise<boolean> {
    await this.prisma.auditor.update({
      where: {
        id: auditorId
      },
      data: {
        isFirstTime
      }
    })

    return true
  }

  async findByUserName(username: string): Promise<Auditor | null> {
    const auditor = await this.prisma.auditor.findFirst({
      where: {
        username: {
          equals: username,
          mode: 'insensitive'
        },
        isDeleted: false
      },
      include: {
        listProject: true,
        profile: true
      }
    })

    if (!auditor) return null

    return PrismaAuditorMapper.toDomain(auditor)
  }

  async findByEmail(email: string): Promise<Auditor | null> {
    const auditor = await this.prisma.auditor.findFirst({
      where: {
        email: {
          equals: email,
          mode: 'insensitive'
        },
        isDeleted: false
      },
      include: {
        listProject: true,
        profile: true
      }
    })

    if (!auditor) return null

    return PrismaAuditorMapper.toDomain(auditor)
  }

  async findByName(name: string): Promise<Auditor | null> {
    const auditor = await this.prisma.auditor.findFirst({
      where: {
        firstName: {
          equals: name,
          mode: 'insensitive'
        },
        lastName: {
          equals: name,
          mode: 'insensitive'
        },
        isDeleted: false
      },
      include: {
        listProject: true,
        profile: true
      }
    })

    if (!auditor) return null

    return PrismaAuditorMapper.toDomain(auditor)
  }

  async findById(auditorId: string): Promise<Auditor | null> {
    const auditor = await this.prisma.auditor.findFirst({
      where: {
        id: auditorId,
        isDeleted: false
      },
      include: {
        listProject: true,
        profile: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    if (!auditor) return null

    return PrismaAuditorMapper.toDomain(auditor)
  }

  async findAll({
    limit,
    name,
    orderBy,
    page,
    projectId
  }: {
    name: string,
    page: number,
    limit: number,
    orderBy: 'asc' | 'desc'
    projectId: string
  }): Promise<Pagination<Auditor>> {
    const skip = (page - 1) * limit;

    const whereClause: Prisma.AuditorWhereInput = name
      ? {
        firstName: {
          contains: name,
          mode: 'insensitive',
        },
      }
      : {};

    whereClause.isDeleted = false

    if (projectId) {
      whereClause.listProject = {
        every: {
          id: projectId!
        }
      }
    }

    const orderClause: Prisma.AuditorOrderByWithRelationInput = {
      firstName: orderBy,
    };

    const [auditors, totalCount] = await Promise.all([
      this.prisma.auditor.findMany({
        where: whereClause,
        skip: skip,
        take: limit,
        orderBy: orderClause,
        include: {
          listProject: true,
          profile: true
        }
      }),
      this.prisma.auditor.count({ where: whereClause }),
    ]);

    const lastPage = Math.ceil(totalCount / limit);
    const next = page < lastPage ? page + 1 : 0;
    const prev = page > 1 ? page - 1 : 0;

    const responseAuditors = auditors.map(item => PrismaAuditorMapper.toDomain(item))

    return {
      data: responseAuditors,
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

  async create(auditor: Auditor): Promise<void> {
    const auditorToCreate = PrismaAuditorMapper.toPrisma(auditor)
    console.log("dados do auditor: ", auditor, auditorToCreate)

    await this.prisma.auditor.create({
      data: {
        ...auditorToCreate,
        listProject: {
          connect: auditor.listProjectsId.map(item => ({
            id: item
          }))
        }
      }
    })

  }

  async update(auditor: Auditor): Promise<void> {
    const auditorToUpdate = PrismaAuditorMapper.toPrisma(auditor)

    await this.prisma.auditor.update({
      data: auditorToUpdate,
      where: {
        id: auditorToUpdate.id
      }
    })
  }

}
