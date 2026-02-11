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
import { ComplaintStatus } from "@/domain/project/enterprise/complaint";

interface UpdateComplaintStatusUseCaseRequest {
  id: string,
  status: ComplaintStatus
}

type UpdateComplaintStatusUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class UpdateComplaintStatusUseCase {
  constructor(
    private complaintsRepository: IComplaintsRepository,
    private complaintActivityRepository: IComplaintActivityRepository
  ) { }

  async execute({
    id,
    status
  }: UpdateComplaintStatusUseCaseRequest): Promise<UpdateComplaintStatusUseCaseResponse> {
    const exitComplaint = await this.complaintsRepository.findById(id)

    if (!exitComplaint) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar o problema para atualizar"))
    }

    await this.complaintsRepository.updateStatus(id, status);
    await this.complaintActivityRepository.create({
      complaintId: exitComplaint.id,
      createdAt: new Date(),
      description: "Reclamação enviada para a lista de: " + 
        status == ComplaintStatus.ResolutionTime ? "Em Resolução" :
        status == ComplaintStatus.Forwarded ? "Encaminhada" : 
        status == ComplaintStatus.Solved ? "Resolvida" : 
        "Não Resolvida",
      id: randomUUID(),
      username: "system",
    })
    return right(null);
  }
}
