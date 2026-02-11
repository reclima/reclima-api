import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IComplaintsRepository } from "../../repositories/complaint.repository";

interface DeleteComplaintUseCaseRequest {
  id: string
}

type DeleteComplaintUseCaseResponse = Either<
  ResourceNotFoundError,
  boolean
>

@Injectable()
export class DeleteComplaintUseCase {
  constructor(
    private complaintRepository: IComplaintsRepository
  ) { }

  async execute({
    id
  }: DeleteComplaintUseCaseRequest): Promise<DeleteComplaintUseCaseResponse> {
    const auditor = await this.complaintRepository.delete(id)

    if (!auditor) {
      return left(new ResourceNotFoundError("Não foi possivel eliminar a reclamação"))
    }

    return right(auditor);
  }
}
