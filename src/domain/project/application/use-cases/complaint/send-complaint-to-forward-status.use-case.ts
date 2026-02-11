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

interface SendComplaintToForwardStatusUseCaseRequest {
  id: string,
  date: string
  forwardTo: string
  reason: string
}

type SendComplaintToForwardStatusUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class SendComplaintToForwardStatusUseCase {
  constructor(
    private complaintsRepository: IComplaintsRepository,
    private complaintsActivitiesRepository: IComplaintActivityRepository
  ) { }

  async execute({
    id,
    date,
    forwardTo,
    reason
  }: SendComplaintToForwardStatusUseCaseRequest): Promise<SendComplaintToForwardStatusUseCaseResponse> {
    const exitComplaint = await this.complaintsRepository.findById(id)

    if (!exitComplaint) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar o problema para atualizar"))
    }

    await this.complaintsRepository.setAsForward(id, {
      date,
      forwardTo,
      reason
    });
    await this.complaintsActivitiesRepository.create({
      complaintId: exitComplaint.id,
      createdAt: new Date(),
      description: "Reclamação enviada para a lista de: Encaminhada",
      id: randomUUID(),
      username: "system",
    })

    return right(null);
  }
}
