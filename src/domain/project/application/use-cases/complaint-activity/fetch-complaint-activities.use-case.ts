import {
    Either,
    right
  } from "@/core/either";
  import { Injectable } from "@nestjs/common";
  
  import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
  import { Pagination } from "@/core/repositories/pagination-params";
  import { IComplaintActivityRepository } from "../../repositories/complaint-activity.repository";
  import { ComplaintActivity } from "@/domain/project/enterprise/complaint-activity";
  
  interface FetchComplaintActivitiesUseCaseRequest {
    page: number;
    limit: number;
    username: string;
    complaintId: string;
    orderBy: 'asc' | 'desc';
  }
  
  type FetchComplaintActivitiesUseCaseResponse = Either<
    ResourceNotFoundError,
    Pagination<ComplaintActivity>
  >
  
  @Injectable()
  export class FetchComplaintActivitiesUseCase {
    constructor(
      private complaintActivitysRepository: IComplaintActivityRepository
    ) { }
  
    async execute({
      username,
      complaintId,
      limit,
      orderBy,
      page
    }: FetchComplaintActivitiesUseCaseRequest): Promise<FetchComplaintActivitiesUseCaseResponse> {
      const complaintPagination = await this.complaintActivitysRepository.findAll({
        username,
        complaintId,
        limit,
        orderBy,
        page
      })
  
      return right(complaintPagination);
    }
  }
  