import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Complaint } from "@/domain/project/enterprise/complaint";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IComplaintsRepository } from "../../repositories/complaint.repository";
import { Pagination } from "@/core/repositories/pagination-params";

interface FetchAllComplaintUseCaseRequest {
  page: number;
  limit: number;
  name: string;
  code: string;
  orderBy: 'asc' | 'desc';
  projectId: string
  status: string
}

type FetchAllComplaintUseCaseResponse = Either<
  ResourceNotFoundError,
  Pagination<Complaint>
>

@Injectable()
export class FetchAllComplaintUseCase {
  constructor(
    private complaintsRepository: IComplaintsRepository
  ) { }

  async execute({
    name,
    limit,
    orderBy,
    page,
    projectId,
    status
  }: FetchAllComplaintUseCaseRequest): Promise<FetchAllComplaintUseCaseResponse> {
    const complaintPagination = await this.complaintsRepository.findAll({
      name,
      limit,
      orderBy,
      page,
      projectId,
      status
    })

    return right(complaintPagination);
  }
}
