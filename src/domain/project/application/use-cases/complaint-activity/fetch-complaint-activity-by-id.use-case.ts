import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IComplaintActivityRepository } from "../../repositories/complaint-activity.repository";
import { ComplaintActivity } from "@/domain/project/enterprise/complaint-activity";

interface FetchComplaintActivityByIdUseCaseRequest {
  id: string
}

type FetchComplaintActivityByIdUseCaseResponse = Either<
  ResourceNotFoundError,
  ComplaintActivity | null
>

@Injectable()
export class FetchComplaintActivityByIdUseCase {
  constructor(
    private complaintActivitysRepository: IComplaintActivityRepository
  ) { }

  async execute({
    id
  }: FetchComplaintActivityByIdUseCaseRequest): Promise<FetchComplaintActivityByIdUseCaseResponse> {
    const complaint = await this.complaintActivitysRepository.findById(id)

    if (!complaint) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar o complainto"))
    }

    return right(complaint);
  }
}
