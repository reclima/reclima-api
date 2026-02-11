import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IComplaintsRepository } from "../../repositories/complaint.repository";
import { Complaint } from "@/domain/project/enterprise/complaint";

interface FetchComplaintStatusUseCaseRequest {
  code: string
}

type FetchComplaintStatusUseCaseResponse = Either<
  ResourceNotFoundError,
  {
    status: string,
    complaint: Complaint
  }
>

@Injectable()
export class FetchComplaintStatusUseCase {
  constructor(
    private complaintsRepository: IComplaintsRepository
  ) { }

  async execute({
    code
  }: FetchComplaintStatusUseCaseRequest): Promise<FetchComplaintStatusUseCaseResponse> {
    const complaint = await this.complaintsRepository.findByReferenceNumber(code)

    if (!complaint) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar o complainto"))
    }

    return right({
      status: complaint.status,
      complaint
    });
  }
}
