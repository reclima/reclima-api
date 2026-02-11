import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Complaint, ComplaintStatus } from '@/domain/project/enterprise/complaint';
import { IComplaintsRepository } from '@/domain/project/application/repositories/complaint.repository';
import { Pagination } from '@/core/repositories/pagination-params';
import { PrismaComplaintMapper } from '../mappers/prisma-complaint-mapper';
import { ComplaintStatus as ComplaintStatusPrisma, Prisma } from '@prisma/client';

@Injectable()
export class PrismaComplaintRepository implements IComplaintsRepository {
  constructor(private prisma: PrismaService) { }

  async updateAttachment(id: string, attachment: string): Promise<boolean> {
    const total = await this.prisma.complaint.updateMany({
      where: {
        id
      },
      data: {
        attachment
      }
    })

    return total.count != 0
  }
  
  async delete(id: string): Promise<boolean> {
    const total = await this.prisma.complaint.updateMany({
      where: {
        id
      },
      data: {
        isDeleted: true
      }
    })

    return total.count != 0
  }

  async setAsForward(id: string, {
    date,
    forwardTo,
    reason
  }: {
    date: string;
    forwardTo: string;
    reason: string;
  }): Promise<boolean> {
    await this.prisma.complaint.update({
      where: {
        id
      },
      data: {
        forwarddate: date,
        forwardTo: forwardTo,
        forwardReason: reason,
        status: ComplaintStatusPrisma.Forwarded
      }
    })

    return true
  }

  async countComplaints(): Promise<number> {
    return await this.prisma.complaint.count()
  }

  async findByReferenceNumber(referenceNumber: string): Promise<Complaint | null> {
    const complaint = await this.prisma.complaint.findFirst({
      where: {
        referenceNumber,
        isDeleted: false
      },
      include: {
        project: {
          include: {
            listNeighborhood: true
          }
        }
      }
    })

    if (!complaint) return null

    return PrismaComplaintMapper.toDomain(complaint, {
      auditor: complaint.project.auditor,
      characteristics: complaint.project.characteristics,
      code: complaint.project.code,

      contractor: complaint.project.contractor,
      endDate: complaint.project.endDate,
      id: complaint.project.id,
      name: complaint.project.name,
      startDate: complaint.project.startDate,
      listNeighborhood: [],
      listNeighborhoodId: []
    })
  }

  async setAsResolved(id: string, data: { resolutionSummary: string; satisfactionLevel: string; }): Promise<boolean> {
    await this.prisma.complaint.update({
      where: {
        id
      },
      data: {
        resolutionSummary: data.resolutionSummary,
        satisfactionLevel: data.satisfactionLevel as any,
        status: ComplaintStatusPrisma.Solved
      }
    })

    return true
  }

  async updateStatus(id: string, status: ComplaintStatus): Promise<boolean> {
    await this.prisma.complaint.update({
      where: {
        id
      },
      data: {
        status:
          status == ComplaintStatus.Forwarded ? ComplaintStatusPrisma.Forwarded :
            status == ComplaintStatus.NotSolved ? ComplaintStatusPrisma.NotSolved :
              status == ComplaintStatus.ResolutionTime ? ComplaintStatusPrisma.ResolutionTime :
                ComplaintStatusPrisma.Solved
      }
    })

    return true
  }

  async findById(complaintId: string): Promise<Complaint | null> {
    const complaint = await this.prisma.complaint.findFirst({
      where: {
        id: complaintId,
        isDeleted: false
      },
      include: {
        project: {
          include: {
            listNeighborhood: true
          }
        }
      }
    })

    if (!complaint) return null

    return PrismaComplaintMapper.toDomain(complaint, {
      auditor: complaint.project.auditor,
      characteristics: complaint.project.characteristics,
      code: complaint.project.code,

      contractor: complaint.project.contractor,
      endDate: complaint.project.endDate,
      id: complaint.project.id,
      name: complaint.project.name,
      startDate: complaint.project.startDate,
      listNeighborhood: [],
      listNeighborhoodId: []
    })
  }

  async findAll({
    limit,
    name,
    orderBy,
    projectId,
    page,
    status
  }: {
    name: string,
    page: number,
    limit: number,
    projectId: string
    orderBy: 'asc' | 'desc',
    status: string
  }): Promise<Pagination<Complaint>> {
    const skip = (page - 1) * limit;

    const whereClause: Prisma.ComplaintWhereInput = {};

    whereClause.isDeleted = false

    if (projectId) {
      whereClause.projectId = projectId
    }

    if (status) {
      whereClause.status =
        status == "Forwarded" ? ComplaintStatusPrisma.Forwarded :
          status == "NotSolved" ? ComplaintStatusPrisma.NotSolved :
            status == "ResolutionTime" ? ComplaintStatusPrisma.ResolutionTime :
              ComplaintStatusPrisma.Solved
    }

    const orderClause: Prisma.ComplaintOrderByWithRelationInput = {
      createdAt: 'desc'
    };

    const [complaints, totalCount] = await Promise.all([
      this.prisma.complaint.findMany({
        where: whereClause,
        skip: skip,
        take: limit,
        orderBy: orderClause,
        include: {
          project: {
            include: {
              listNeighborhood: true
            }
          }
        }
      }),
      this.prisma.complaint.count({ where: whereClause }),
    ]);

    const lastPage = Math.ceil(totalCount / limit);
    const next = page < lastPage ? page + 1 : 0;
    const prev = page > 1 ? page - 1 : 0;

    const responseComplaints = complaints.map(item => PrismaComplaintMapper.toDomain(item, {
      auditor: item.project.auditor,
      characteristics: item.project.characteristics,
      code: item.project.code,
      contractor: item.project.contractor,
      endDate: item.project.endDate,
      id: item.project.id,
      name: item.project.name,
      startDate: item.project.startDate,
      listNeighborhood: [],
      listNeighborhoodId: []
    }))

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

  async create(complaint: Complaint): Promise<void> {
    const complaintToCreate = PrismaComplaintMapper.toPrisma(complaint)

    await this.prisma.complaint.create({
      data: complaintToCreate
    })
  }

  async update(complaint: Complaint): Promise<void> {
    const complaintToUpdate = PrismaComplaintMapper.toPrisma(complaint)

    await this.prisma.complaint.update({
      data: complaintToUpdate,
      where: {
        id: complaintToUpdate.id
      }
    })
  }

}
