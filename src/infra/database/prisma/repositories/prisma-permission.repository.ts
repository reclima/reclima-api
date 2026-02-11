import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { Pagination } from '@/core/repositories/pagination-params';
import { Prisma } from '@prisma/client';
import { IPermissionRepository } from '@/domain/users/application/repositories/permission.repository';
import { Permission } from '@/domain/users/enterprise/permission';
import { PrismaPermissionMapper } from '../mappers/prisma-permission.mapper';

@Injectable()
export class PrismaPermissionRepository implements IPermissionRepository {
  constructor(private prisma: PrismaService) { }
  
  async delete(id: string): Promise<boolean> {
    const total = await this.prisma.permission.updateMany({
      where: {
        id
      },
      data: {
        isDeleted: true
      }
    })

    return total.count != 0
  }

  async findById(permissionId: string): Promise<Permission | null> {
    const auditor = await this.prisma.permission.findFirst({
      where: {
        id: permissionId,
        isDeleted: false
      },
    })

    if (!auditor) return null

    return PrismaPermissionMapper.toDomain(auditor)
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
  }): Promise<Pagination<Permission>> {
    const skip = (page - 1) * limit;

    const whereClause: Prisma.PermissionWhereInput = name
      ? {
        action: {
          contains: name,
          mode: 'insensitive',
        },
      }
      : {};

    whereClause.isDeleted = false

    const orderClause: Prisma.PermissionOrderByWithRelationInput = {
      action: orderBy,
    };

    const [permissions, totalCount] = await Promise.all([
      this.prisma.permission.findMany({
        where: whereClause,
        skip: skip,
        take: limit,
        orderBy: orderClause
      }),
      this.prisma.permission.count({ where: whereClause }),
    ]);

    const lastPage = Math.ceil(totalCount / limit);
    const next = page < lastPage ? page + 1 : 0;
    const prev = page > 1 ? page - 1 : 0;

    const responsePermissions = permissions.map(item => PrismaPermissionMapper.toDomain(item))

    return {
      data: responsePermissions,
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

  async create(permission: Permission): Promise<void> {
    const permissionToCreate = PrismaPermissionMapper.toPrisma(permission)

    await this.prisma.permission.create({
      data: permissionToCreate
    })
  }

  async update(permission: Permission): Promise<void> {
    const permissionToUpdate = PrismaPermissionMapper.toPrisma(permission)

    await this.prisma.auditor.update({
      data: permissionToUpdate,
      where: {
        id: permissionToUpdate.id
      }
    })
  }

}
