import { Complaint as ComplaintPrisma } from "@prisma/client";
import { Complaint as ComplaintDomain, ComplaintStatus } from "@/domain/project/enterprise/complaint";
import { Project } from "@/domain/project/enterprise/project";

export class PrismaComplaintMapper {
  static toDomain(complaint: ComplaintPrisma, project: Project): ComplaintDomain {
    return {
      title: complaint.title,
      age: complaint.age,
      category: complaint.category,
      categoryDescription: complaint.categoryDescription,
      channel: complaint.channel,
      createdAt: complaint.createdAt,
      description: complaint.description,
      email: complaint.email,
      firstName: complaint.firstName,
      gender: complaint.gender,
      id: complaint.id,
      lastName: complaint.lastName,
      occupation: complaint.occupation,
      phone: complaint.phone,
      project,
      projectId: complaint.projectId,
      receivedAt: complaint.receivedAt,
      referenceNumber: complaint.referenceNumber,
      resolutionDate: complaint.resolutionDate!,
      resolutionSummary: complaint.resolutionSummary!,
      responsibleOrganization: complaint.responsibleOrganization,
      satisfactionLevel: complaint.satisfactionLevel!,
      status: complaint.status == "NotSolved" ? ComplaintStatus.NotSolved : complaint.status == "Forwarded" ? ComplaintStatus.Forwarded :
      complaint.status == "Solved" ? ComplaintStatus.Solved : ComplaintStatus.ResolutionTime,
      ticket: complaint.ticket,
      type: complaint.type,
      typeDescription: complaint.typeDescription,
      duration: complaint.duration,
      forwarddate: complaint.forwarddate,
      forwardReason: complaint.forwardReason,
      forwardTo: complaint.forwardTo,
      resolutionJustification: complaint.resolutionJustification,
      resolutionSolvedBy: complaint.resolutionSolvedBy,
      attachment: complaint.attachment,
      username: complaint.username
    }
  }

  static toPrisma(complaint: ComplaintDomain): ComplaintPrisma {
    return {
      title: complaint.title,
      age: complaint.age,
      category: complaint.category,
      categoryDescription: complaint.categoryDescription,
      channel: complaint.channel,
      createdAt: complaint.createdAt,
      description: complaint.description,
      email: complaint.email,
      firstName: complaint.firstName,
      gender: complaint.gender,
      id: complaint.id,
      lastName: complaint.lastName,
      occupation: complaint.occupation,
      phone: complaint.phone,
      projectId: complaint.projectId,
      receivedAt: complaint.receivedAt,
      referenceNumber: complaint.referenceNumber,
      resolutionDate: complaint.resolutionDate,
      resolutionSummary: complaint.resolutionSummary,
      responsibleOrganization: complaint.responsibleOrganization,
      satisfactionLevel: complaint.satisfactionLevel,
      status: complaint.status == "Não Resolvida" ? "NotSolved" : complaint.status == "Encaminhada" ? "Forwarded" :
        complaint.status == "Resolvidas" ? "Solved" : "ResolutionTime",
      ticket: complaint.ticket,
      type: complaint.type,
      typeDescription: complaint.typeDescription,
      duration: complaint.duration,
      forwarddate: complaint.forwarddate,
      forwardReason: complaint.forwardReason,
      forwardTo: complaint.forwardTo,
      resolutionJustification: complaint.resolutionJustification,
      resolutionSolvedBy: complaint.resolutionSolvedBy,
      isDeleted: false,
      attachment: complaint.attachment,
      username: complaint.username
    }
  }
}