import { Pagination } from "@/core/repositories/pagination-params";
import { ComplaintActivity } from "../../enterprise/complaint-activity";

export abstract class IComplaintActivityRepository {
  abstract delete(id: string): Promise<boolean>
  abstract findById(id: string): Promise<ComplaintActivity | null>
  abstract findAll(filters: {
    complaintId: string,
    username: string
    page: number,
    limit: number,
    orderBy: 'asc' | 'desc'
  }): Promise<Pagination<ComplaintActivity>>
  abstract create(complaintActivity: ComplaintActivity): Promise<void>
}
