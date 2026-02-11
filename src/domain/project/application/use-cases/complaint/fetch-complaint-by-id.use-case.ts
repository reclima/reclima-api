import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Complaint } from "@/domain/project/enterprise/complaint";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IComplaintsRepository } from "../../repositories/complaint.repository";

interface FetchComplaintByIdUseCaseRequest {
  id: string
}

type FetchComplaintByIdUseCaseResponse = Either<
  ResourceNotFoundError,
  Complaint | null
>

@Injectable()
export class FetchComplaintByIdUseCase {
  constructor(
    private complaintsRepository: IComplaintsRepository
  ) { }

  async execute({
    id
  }: FetchComplaintByIdUseCaseRequest): Promise<FetchComplaintByIdUseCaseResponse> {
    const complaint = await this.complaintsRepository.findById(id)

    if (!complaint) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar o complainto"))
    }

    return right(complaint);
  }
}
