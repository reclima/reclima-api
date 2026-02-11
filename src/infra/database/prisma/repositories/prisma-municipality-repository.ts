import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Municipality } from '@/domain/location/enterprise/municipality';
import { IMunicipalitiesRepository } from '@/domain/location/application/repositories/municipality.repository';
import { Pagination } from '@/core/repositories/pagination-params';
import { PrismaMunicipalityMapper } from '../mappers/prisma-municipality-mapper';
import { Prisma } from '@prisma/client';

@Injectable()
export class PrismaMunicipalityRepository implements IMunicipalitiesRepository {
  constructor(private prisma: PrismaService) { }
  
  async delete(id: string): Promise<boolean> {
    const total = await this.prisma.municipality.updateMany({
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
    return await this.prisma.municipality.count()
  }

  async findByName(name: string): Promise<Municipality | null> {
    const municipality = await this.prisma.municipality.findFirst({
      where: {
        name: {
          equals: name,
          mode: 'insensitive'
        },
        isDeleted: false
      },
      include: {
        province: true
      }
    })

    if (!municipality) return null

    return PrismaMunicipalityMapper.toDomain(municipality, municipality.province.name)
  }

  async findById(municipalityId: string): Promise<Municipality | null> {
    const municipality = await this.prisma.municipality.findFirst({
      where: {
        id: municipalityId,
        isDeleted: false
      },
      include: {
        province: true
      }
    })

    if (!municipality) return null

    return PrismaMunicipalityMapper.toDomain(municipality, municipality.province.name)
  }

  async findAll({
    limit,
    name,
    orderBy,
    page,
    provinceId
  }: {
    name: string,
    provinceId: string,
    page: number,
    limit: number,
    orderBy: 'asc' | 'desc'
  }): Promise<Pagination<Municipality>> {
    const skip = (page - 1) * limit;

    const whereClause: Prisma.MunicipalityWhereInput = name
      ? {
        name: {
          contains: name,
          mode: 'insensitive',
        },
      }
      : {};

    whereClause.isDeleted = false

    whereClause.provinceId = provinceId
      ? provinceId
      : {};

    const orderClause = {
      name: orderBy,
    };

    const [municipalities, totalCount] = await Promise.all([
      this.prisma.municipality.findMany({
        where: whereClause,
        skip: skip,
        take: limit,
        orderBy: orderClause,
        include: {
          province: true
        }
      }),
      this.prisma.municipality.count({ where: whereClause }),
    ]);

    const lastPage = Math.ceil(totalCount / limit);
    const next = page < lastPage ? page + 1 : 0;
    const prev = page > 1 ? page - 1 : 0;

    const responseMunicipalities = municipalities.map(item => PrismaMunicipalityMapper.toDomain(item, item.province.name))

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

  async create(municipality: Municipality): Promise<void> {
    const municipalityToCreate = PrismaMunicipalityMapper.toPrisma(municipality)

    await this.prisma.municipality.create({
      data: municipalityToCreate
    })
  }

  async update(municipality: Municipality): Promise<void> {
    const municipalityToUpdate = PrismaMunicipalityMapper.toPrisma(municipality)

    await this.prisma.municipality.update({
      data: municipalityToUpdate,
      where: {
        id: municipalityToUpdate.id
      }
    })
  }

}
