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

interface SetComplaintSolvedUseCaseRequest {
  id: string,
  resolutionSummary: string
  satisfactionLevel: string
  resolutionSolvedBy: string
  resolutionDate: string
  resolutionJustification: string
}

type SetComplaintSolvedUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class SetComplaintSolvedUseCase {
  constructor(
    private complaintsRepository: IComplaintsRepository,
    private complaintsActivitiesRepository: IComplaintActivityRepository
  ) { }

  async execute({
    id,
    resolutionSummary,
    satisfactionLevel
  }: SetComplaintSolvedUseCaseRequest): Promise<SetComplaintSolvedUseCaseResponse> {
    const exitComplaint = await this.complaintsRepository.findById(id)

    if (!exitComplaint) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar o problema para atualizar"))
    }

    await this.complaintsRepository.setAsResolved(id, {
      resolutionSummary,
      satisfactionLevel
    });
    await this.complaintsActivitiesRepository.create({
      complaintId: exitComplaint.id,
      createdAt: new Date(),
      description: "Reclamação enviada para a lista de: Resolvida",
      id: randomUUID(),
      username: "system",
    })

    return right(null);
  }
}
