import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { IComplaintActivityRepository } from '@/domain/project/application/repositories/complaint-activity.repository';
import { Pagination } from '@/core/repositories/pagination-params';
import { ComplaintActivity } from '@/domain/project/enterprise/complaint-activity';
import { Prisma } from '@prisma/client';
import { PrismaComplaintActivityMapper } from '../mappers/prisma-complaint-activity-mapper';

@Injectable()
export class PrismaComplaintActivityRepository implements IComplaintActivityRepository {
  constructor(private prisma: PrismaService) { }
  
  async delete(id: string): Promise<boolean> {
    const total = await this.prisma.complaintActivity.updateMany({
      where: {
        id
      },
      data: {
        isDeleted: true
      }
    })

    return total.count != 0
  }

  async findById(id: string): Promise<ComplaintActivity | null> {
    const complaint = await this.prisma.complaintActivity.findFirst({
      where: {
        id,
        isDeleted: false
      },
      include: {
        complaint: true
      }
    })

    if (!complaint) return null

    return PrismaComplaintActivityMapper.toDomain(complaint)
  }

  async findAll({
    complaintId,
    limit,
    orderBy,
    page,
    username
  }: {
    complaintId: string;
    username: string;
    page: number;
    limit: number;
    orderBy: 'asc' | 'desc';
  }): Promise<Pagination<ComplaintActivity>> {
    const skip = (page - 1) * limit;

    const whereClause: Prisma.ComplaintActivityWhereInput = {};

    whereClause.isDeleted = false
    if (username) {
      whereClause.username = {
        contains: username,
        mode: 'insensitive'
      }
    }
    if (complaintId) {
      whereClause.complaintId = {
        contains: complaintId,
        mode: 'insensitive'
      }
    }

    const orderClause: Prisma.ComplaintActivityOrderByWithRelationInput = {

    };

    const [complaints, totalCount] = await Promise.all([
      this.prisma.complaintActivity.findMany({
        where: whereClause,
        skip: skip,
        take: limit,
        orderBy: orderClause,
        include: {
          complaint: true
        }
      }),
      this.prisma.complaintActivity.count({ where: whereClause }),
    ]);

    const lastPage = Math.ceil(totalCount / limit);
    const next = page < lastPage ? page + 1 : 0;
    const prev = page > 1 ? page - 1 : 0;

    const responseComplaints = complaints.map(item => PrismaComplaintActivityMapper.toDomain(item))

    return {
      data: responseComplaints,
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

  async create(complaintActivity: ComplaintActivity): Promise<void> {
    const complaintToCreate = PrismaComplaintActivityMapper.toPrisma(complaintActivity)

    await this.prisma.complaintActivity.create({
      data: complaintToCreate
    })
  }


}
