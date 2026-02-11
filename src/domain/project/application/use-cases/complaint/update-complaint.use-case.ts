import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Complaint } from "@/domain/project/enterprise/complaint";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IComplaintsRepository } from "../../repositories/complaint.repository";

interface UpdateComplaintUseCaseRequest {
  id: string,
  referenceNumber: string
  receivedAt: Date
  firstName: string
  lastName: string
  age: string
  gender: string
  occupation: string
  email: string
  phone: string
  category: string
  categoryDescription: string
  description: string
  type: string
  typeDescription: string
  channel: string
  responsibleOrganization: string
  duration: string
  title: string
}

type UpdateComplaintUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class UpdateComplaintUseCase {
  constructor(
    private complaintsRepository: IComplaintsRepository
  ) { }

  async execute({
    id,
    referenceNumber,
    receivedAt,
    firstName,
    lastName,
    age,
    gender,
    occupation,
    email,
    phone,
    category,
    categoryDescription,
    description,
    type,
    typeDescription,
    channel,
    responsibleOrganization,
    duration,
    title
  }: UpdateComplaintUseCaseRequest): Promise<UpdateComplaintUseCaseResponse> {
    const exitComplaint = await this.complaintsRepository.findById(id)

    if (!exitComplaint) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar o problema para atualizar"))
    }

    const complaint = new Complaint(
      exitComplaint.id,
      title,
      exitComplaint.ticket,
      referenceNumber,
      receivedAt,
      firstName,
      lastName,
      age,
      gender,
      occupation,
      email,
      phone,
      category,
      categoryDescription,
      description,
      type,
      typeDescription,
      channel,
      responsibleOrganization,
      exitComplaint.projectId,
      undefined,
      exitComplaint.status,
      exitComplaint.resolutionSummary,
      exitComplaint.resolutionDate,
      exitComplaint.satisfactionLevel,
      exitComplaint.createdAt,
      duration,
      exitComplaint.forwarddate,
      exitComplaint.forwardReason,
      exitComplaint.forwardTo,
      exitComplaint.resolutionJustification,
      exitComplaint.resolutionSolvedBy,
      exitComplaint.attachment,
      exitComplaint.username
    )

    await this.complaintsRepository.update(complaint);

    return right(null);
  }
}
