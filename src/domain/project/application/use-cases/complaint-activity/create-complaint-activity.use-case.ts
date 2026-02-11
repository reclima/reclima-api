import {
  Either,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { ComplaintActivity } from "@/domain/project/enterprise/complaint-activity";
import { IComplaintActivityRepository } from "../../repositories/complaint-activity.repository";

interface AddComplaintActivityUseCaseRequest {
  complaintId: string
  description: string
  username: string
}

type AddComplaintActivityUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class AddComplaintActivityUseCase {
  constructor(
    private complaintActivitysRepository: IComplaintActivityRepository
  ) { }

  async execute({
    complaintId,
    description,
    username
  }: AddComplaintActivityUseCaseRequest): Promise<AddComplaintActivityUseCaseResponse> {
    const activity = new ComplaintActivity(
      randomUUID(),
      description,
      username,
      new Date(),
      complaintId,

    )

    await this.complaintActivitysRepository.create(activity);

    return right(null);
  }
}
