import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IComplaintsRepository } from "../../repositories/complaint.repository";
import { IComplaintActivityRepository } from "../../repositories/complaint-activity.repository";
import { randomUUID } from "crypto";

interface UpdateComplaintAttachmentUseCaseRequest {
  id: string,
  attachment: string
}

type UpdateComplaintAttachmentUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class UpdateComplaintAttachmentUseCase {
  constructor(
    private complaintsRepository: IComplaintsRepository,
    private complaintActivityRepository: IComplaintActivityRepository
  ) { }

  async execute({
    id,
    attachment
  }: UpdateComplaintAttachmentUseCaseRequest): Promise<UpdateComplaintAttachmentUseCaseResponse> {
    const exitComplaint = await this.complaintsRepository.findById(id)

    if (!exitComplaint) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar o problema para atualizar"))
    }

    await this.complaintsRepository.updateAttachment(id, attachment);
    await this.complaintActivityRepository.create({
      complaintId: exitComplaint.id,
      createdAt: new Date(),
      description: "Adicionado novo ficheiro",
      id: randomUUID(),
      username: "system",
    })
    return right(null);
  }
}
