import { Pagination } from "@/core/repositories/pagination-params";
import { Complaint, ComplaintStatus } from "../../enterprise/complaint";

export abstract class IComplaintsRepository {
  abstract delete(id: string): Promise<boolean>
  abstract findById(complaintId: string): Promise<Complaint | null>
  abstract countComplaints(): Promise<number>
  abstract findByReferenceNumber(referenceNumber: string): Promise<Complaint | null>
  abstract findAll(filters: {
    name: string,
    page: number,
    limit: number,
    projectId: string
    orderBy: 'asc' | 'desc'
    status: string
  }): Promise<Pagination<Complaint>>
  abstract create(complaint: Complaint): Promise<void>
  abstract update(complaint: Complaint): Promise<void>
  abstract updateStatus(id: string, status: ComplaintStatus): Promise<boolean>
  abstract updateAttachment(id: string, attachment: string): Promise<boolean>
  abstract setAsResolved(id: string, data: {
    resolutionSummary: string
    satisfactionLevel: string
  }): Promise<boolean>
  abstract setAsForward(id: string, data: {
    date: string
    forwardTo: string
    reason: string
  }): Promise<boolean>
}
