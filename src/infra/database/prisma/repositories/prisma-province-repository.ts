import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Province } from '@/domain/location/enterprise/province';
import { IProvincesRepository } from '@/domain/location/application/repositories/province.repository';
import { Pagination } from '@/core/repositories/pagination-params';
import { PrismaProvinceMapper } from '../mappers/prisma-province-mapper';
import { Prisma } from '@prisma/client';

@Injectable()
export class PrismaProvinceRepository implements IProvincesRepository {
  constructor(private prisma: PrismaService) { }
  
  async delete(id: string): Promise<boolean> {
    const total = await this.prisma.province.updateMany({
      where: {
        id
      },
      data: {
        isDeleted: true
      }
    })

    return total.count != 0
  }

  async count(): Promise<number> {
    return await this.prisma.province.count()
  }

  async findByName(name: string): Promise<Province | null> {
    const province = await this.prisma.province.findFirst({
      where: {
        name: {
          equals: name,
          mode: 'insensitive'
        },
        isDeleted: false
      }
    })

    if (!province) return null

    return PrismaProvinceMapper.toDomain(province)
  }

  async findById(provinceId: string): Promise<Province | null> {
    const province = await this.prisma.province.findFirst({
      where: {
        id: provinceId,
        isDeleted: false
      }
    })

    if (!province) return null

    return PrismaProvinceMapper.toDomain(province)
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
  }): Promise<Pagination<Province>> {
    const skip = (page - 1) * limit;

    const whereClause: Prisma.ProvinceWhereInput = name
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

    const [provinces, totalCount] = await Promise.all([
      this.prisma.province.findMany({
        where: whereClause,
        skip: skip,
        take: limit,
        orderBy: orderClause,
      }),
      this.prisma.province.count({ where: whereClause }),
    ]);

    const lastPage = Math.ceil(totalCount / limit);
    const next = page < lastPage ? page + 1 : 0;
    const prev = page > 1 ? page - 1 : 0;

    const responseProvinces = provinces.map(item => PrismaProvinceMapper.toDomain(item))

    return {
      data: responseProvinces,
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

  async create(province: Province): Promise<void> {
    const provinceToCreate = PrismaProvinceMapper.toPrisma(province)

    await this.prisma.province.create({
      data: provinceToCreate
    })
  }

  async update(province: Province): Promise<void> {
    const provinceToUpdate = PrismaProvinceMapper.toPrisma(province)

    await this.prisma.province.update({
      data: provinceToUpdate,
      where: {
        id: provinceToUpdate.id
      }
    })
  }

}
