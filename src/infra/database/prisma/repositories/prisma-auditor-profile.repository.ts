import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Pagination } from '@/core/repositories/pagination-params';
import { Prisma } from '@prisma/client';
import { IAuditorProfileRepository } from '@/domain/users/application/repositories/auditor-profile.repository';
import { AuditorProfile } from '@/domain/users/enterprise/auditor-profile';
import { PrismaAuditorProfileMapper } from '../mappers/prisma-auditor-profile.mapper';

@Injectable()
export class PrismaAuditorProfileRepository implements IAuditorProfileRepository {
  constructor(private prisma: PrismaService) { }

  async delete(id: string): Promise<boolean> {
    const total = await this.prisma.profile.updateMany({
      where: {
        id
      },
      data: {
        isDeleted: true
      }
    })

    return total.count != 0
  }

  async findById(profileId: string): Promise<AuditorProfile | null> {
    const profile = await this.prisma.profile.findFirst({
      where: {
        id: profileId,
        isDeleted: false
      },
      include: {
        permissions: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    if (!profile) return null

    return PrismaAuditorProfileMapper.toDomain(profile)
  }

  async findAll({
    limit,
    name,
    orderBy,
    page,
  }: {
    name: string,
    page: number,
    limit: number
    orderBy: 'asc' | 'desc'
  }): Promise<Pagination<AuditorProfile>> {
    const skip = (page - 1) * limit;

    const whereClause: Prisma.ProfileWhereInput = name
      ? {
        name: {
          contains: name,
          mode: 'insensitive',
        },
      }
      : {};

    whereClause.isDeleted = false

    const orderClause: Prisma.ProfileOrderByWithRelationInput = {
      name: orderBy,
    };

    const [auditors, totalCount] = await Promise.all([
      this.prisma.profile.findMany({
        where: whereClause,
        skip: skip,
        take: limit,
        orderBy: orderClause,
        include: {
          permissions: true
        }
      }),
      this.prisma.profile.count({ where: whereClause }),
    ]);

    const lastPage = Math.ceil(totalCount / limit);
    const next = page < lastPage ? page + 1 : 0;
    const prev = page > 1 ? page - 1 : 0;

    const responseAuditors = auditors.map(item => PrismaAuditorProfileMapper.toDomain(item))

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

  async create(auditor: AuditorProfile): Promise<void> {
    const auditorToCreate = PrismaAuditorProfileMapper.toPrisma(auditor)

    const response = await this.prisma.profile.create({
      data: {
        ...auditorToCreate,
        permissions: {
          connect: auditor.permissionIds.map(item => ({
            id: item
          }))
        }
      }
    })
  }

  async update(auditor: AuditorProfile): Promise<void> {
    const auditorToUpdate = PrismaAuditorProfileMapper.toPrisma(auditor)

    const currentAuditor = await this.findById(auditor.id)

    await this.prisma.profile.update({
      data: {
        ...auditorToUpdate,
        permissions: {
          disconnect: currentAuditor?.permissionIds.map(item => ({
            id: item
          })),
          connect: auditor.permissionIds.map(item => ({
            id: item
          }))
        },
      },
      where: {
        id: auditorToUpdate.id
      }
    })
  }

}
