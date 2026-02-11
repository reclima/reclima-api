import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Commune } from '@/domain/location/enterprise/commune';
import { ICommunesRepository } from '@/domain/location/application/repositories/commune.repository';
import { Pagination } from '@/core/repositories/pagination-params';
import { PrismaCommuneMapper } from '../mappers/prisma-commune-mapper';
import { Prisma } from '@prisma/client';

@Injectable()
export class PrismaCommuneRepository implements ICommunesRepository {
  constructor(private prisma: PrismaService) { }
  
  async delete(id: string): Promise<boolean> {
    const total = await this.prisma.commune.updateMany({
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
    return await this.prisma.commune.count()
  }

  async findByName(name: string): Promise<Commune | null> {
    const commune = await this.prisma.commune.findFirst({
      where: {
        name: {
          equals: name,
          mode: 'insensitive'
        },
        isDeleted: false
      },
      include: {
        municipality: {
          include: {
            province: true
          }
        }
      }
    })

    if (!commune) return null

    return PrismaCommuneMapper.toDomain(commune, {
      municipalityName: commune.municipality.name,
      provinceId: commune.municipality.provinceId,
      provinceName: commune.municipality.province.name
    })
  }

  async findById(communeId: string): Promise<Commune | null> {
    const commune = await this.prisma.commune.findFirst({
      where: {
        id: communeId,
        isDeleted: false
      },
      include: {
        municipality: {
          include: {
            province: true
          }
        }
      }
    })

    if (!commune) return null

    return PrismaCommuneMapper.toDomain(commune, {
      municipalityName: commune.municipality.name,
      provinceId: commune.municipality.provinceId,
      provinceName: commune.municipality.province.name
    })
  }

  async findAll({
    limit,
    name,
    orderBy,
    page,
    municipalityId
  }: {
    name: string,
    municipalityId: string,
    page: number,
    limit: number,
    orderBy: 'asc' | 'desc'
  }): Promise<Pagination<Commune>> {
    const skip = (page - 1) * limit;

    const whereClause: Prisma.CommuneWhereInput = name
      ? {
        name: {
          contains: name,
          mode: 'insensitive',
        },
      }
      : {};

    whereClause.isDeleted = false
    whereClause.municipalityId = municipalityId
      ? municipalityId
      : {};

    const orderClause = {
      name: orderBy,
    };

    const [municipalities, totalCount] = await Promise.all([
      this.prisma.commune.findMany({
        where: whereClause,
        skip: skip,
        take: limit,
        orderBy: orderClause,
        include: {
          municipality: {
            include: {
              province: true
            }
          }
        }
      }),
      this.prisma.commune.count({ where: whereClause }),
    ]);

    const lastPage = Math.ceil(totalCount / limit);
    const next = page < lastPage ? page + 1 : 0;
    const prev = page > 1 ? page - 1 : 0;

    const responseMunicipalities = municipalities.map(item => PrismaCommuneMapper.toDomain(item, {
      municipalityName: item.municipality.name,
      provinceId: item.municipality.provinceId,
      provinceName: item.municipality.province.name
    }))

    return {
      data: responseMunicipalities,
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

  async create(commune: Commune): Promise<void> {
    const communeToCreate = PrismaCommuneMapper.toPrisma(commune)

    await this.prisma.commune.create({
      data: communeToCreate
    })
  }

  async update(commune: Commune): Promise<void> {
    const communeToUpdate = PrismaCommuneMapper.toPrisma(commune)

    await this.prisma.commune.update({
      data: communeToUpdate,
      where: {
        id: communeToUpdate.id
      }
    })
  }

}
