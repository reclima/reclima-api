import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Neighborhood } from '@/domain/location/enterprise/neighborhood';
import { INeighborhoodsRepository } from '@/domain/location/application/repositories/neighborhood.repository';
import { Pagination } from '@/core/repositories/pagination-params';
import { PrismaNeighborhoodMapper } from '../mappers/prisma-neighborhood-mapper';
import { Prisma } from '@prisma/client';

@Injectable()
export class PrismaNeighborhoodRepository implements INeighborhoodsRepository {
  constructor(private prisma: PrismaService) { }
  
  async delete(id: string): Promise<boolean> {
    const total = await this.prisma.neighborhood.updateMany({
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
    return await this.prisma.neighborhood.count()
  }

  async findByName(name: string): Promise<Neighborhood | null> {
    const neighborhood = await this.prisma.neighborhood.findFirst({
      where: {
        name: {
          equals: name,
          mode: 'insensitive'
        },
        isDeleted: false
      },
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
    })

    if (!neighborhood) return null

    return PrismaNeighborhoodMapper.toDomain(neighborhood, {
      communeName: neighborhood.commune.name,
      municipalityId: neighborhood.commune.municipalityId,
      municipalityName: neighborhood.commune.municipality.name,
      provinceId: neighborhood.commune.municipality.provinceId,
      provinceName: neighborhood.commune.municipality.province.name
    })
  }

  async findById(neighborhoodId: string): Promise<Neighborhood | null> {
    const neighborhood = await this.prisma.neighborhood.findFirst({
      where: {
        id: neighborhoodId,
        isDeleted: false
      },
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
    })

    if (!neighborhood) return null

    return PrismaNeighborhoodMapper.toDomain(neighborhood, {
      communeName: neighborhood.commune.name,
      municipalityId: neighborhood.commune.municipalityId,
      municipalityName: neighborhood.commune.municipality.name,
      provinceId: neighborhood.commune.municipality.provinceId,
      provinceName: neighborhood.commune.municipality.province.name
    })
  }

  async findAll({
    limit,
    name,
    orderBy,
    page,
    communeId
  }: {
    name: string,
    communeId: string,
    page: number,
    limit: number,
    orderBy: 'asc' | 'desc'
  }): Promise<Pagination<Neighborhood>> {
    const skip = (page - 1) * limit;

    const whereClause: Prisma.NeighborhoodWhereInput = name
      ? {
        name: {
          contains: name,
          mode: 'insensitive',
        },
      }
      : {};

    whereClause.isDeleted = false

    whereClause.communeId = communeId
      ? communeId
      : {};

    const orderClause = {
      name: orderBy,
    };

    const [neighborhoods, totalCount] = await Promise.all([
      this.prisma.neighborhood.findMany({
        where: whereClause,
        skip: skip,
        take: limit,
        orderBy: orderClause,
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
      }),
      this.prisma.neighborhood.count({ where: whereClause }),
    ]);

    const lastPage = Math.ceil(totalCount / limit);
    const next = page < lastPage ? page + 1 : 0;
    const prev = page > 1 ? page - 1 : 0;

    const responseNeighborhoods = neighborhoods.map(item => PrismaNeighborhoodMapper.toDomain(item, {
      communeName: item.commune.name,
      municipalityId: item.commune.municipalityId,
      municipalityName: item.commune.municipality.name,
      provinceId: item.commune.municipality.provinceId,
      provinceName: item.commune.municipality.province.name
    }))

    return {
      data: responseNeighborhoods,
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

  async create(neighborhood: Neighborhood): Promise<void> {
    const neighborhoodToCreate = PrismaNeighborhoodMapper.toPrisma(neighborhood)

    await this.prisma.neighborhood.create({
      data: neighborhoodToCreate
    })
  }

  async update(neighborhood: Neighborhood): Promise<void> {
    const neighborhoodToUpdate = PrismaNeighborhoodMapper.toPrisma(neighborhood)

    await this.prisma.neighborhood.update({
      data: neighborhoodToUpdate,
      where: {
        id: neighborhoodToUpdate.id
      }
    })
  }

}
