import { ComplaintActivity as ComplaintActivityPrisma } from "@prisma/client";
import { ComplaintActivity as ComplaintActivityDomain } from "@/domain/project/enterprise/complaint-activity";

export class PrismaComplaintActivityMapper {
  static toDomain(complaint: ComplaintActivityPrisma & { complaint: any }): ComplaintActivityDomain {
    return {
      complaintId: complaint.complaintId,
      createdAt: complaint.createdAt,
      description: complaint.description,
      id: complaint.id,
      username: complaint.username,
      complaint: complaint.complaint
    }
  }

  static toPrisma(complaint: ComplaintActivityDomain): ComplaintActivityPrisma {
    return {
      id: complaint.id,
      complaintId: complaint.complaintId,
      createdAt: complaint.createdAt,
      description: complaint.description,
      username: complaint.username,
      isDeleted: false
    }
  }
}