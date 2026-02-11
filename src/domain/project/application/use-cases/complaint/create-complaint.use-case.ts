import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";

import { Complaint, ComplaintStatus } from "@/domain/project/enterprise/complaint";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IComplaintsRepository } from "../../repositories/complaint.repository";
import { IComplaintActivityRepository } from "../../repositories/complaint-activity.repository";
import { SMSSender } from "@/domain/users/application/sms/sms-sender";

interface AddComplaintUseCaseRequest {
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
  projectId: string
  duration: string
  title: string
  username: string
}

type AddComplaintUseCaseResponse = Either<
  ResourceNotFoundError,
  Complaint
>

@Injectable()
export class AddComplaintUseCase {
  constructor(
    private complaintsRepository: IComplaintsRepository,
    private complaintsActivitiesRepository: IComplaintActivityRepository,
    private smsSender: SMSSender
  ) { }

  async execute({
    age,
    category,
    categoryDescription,
    channel,
    description,
    email,
    firstName,
    gender,
    lastName,
    occupation,
    phone,
    receivedAt,
    responsibleOrganization,
    type,
    typeDescription,
    projectId,
    duration,
    title,
    username
  }: AddComplaintUseCaseRequest): Promise<AddComplaintUseCaseResponse> {
    const totalComplaints = await this.complaintsRepository.countComplaints()
    const ticket = totalComplaints + 1
    const referenceNumber = `ticket-${totalComplaints + 1}`
    const id = randomUUID()

    const complaint = new Complaint(
      id,
      title,
      ticket,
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
      projectId,
      undefined,
      ComplaintStatus.NotSolved,
      "",
      new Date(),
      "Não Avaliado",
      new Date(),
      duration,
      "",
      "",
      "",
      "",
      "",
      "",
      username
    )

    await this.complaintsRepository.create(complaint);
    await this.complaintsActivitiesRepository.create({
      complaintId: id,
      createdAt: new Date(),
      description: "Reclamação criada",
      id: randomUUID(),
      username: "system",
    })

    await this.smsSender.send({to: complaint.phone, body: "Reclima. Codigo para acompanhamento da sua reclamação: " + complaint.referenceNumber})

    return right(complaint);
  }
}
