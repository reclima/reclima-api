import { Project } from "./project";

export class Complaint {
  constructor(
    public id: string,
    public title: string,
    public ticket: number,
    public referenceNumber: string,
    public receivedAt: Date,
    public firstName: string,
    public lastName: string,
    public age: string,
    public gender: string,
    public occupation: string,
    public email: string,
    public phone: string,
    public category: string,
    public categoryDescription: string,
    public description: string,
    public type: string,
    public typeDescription: string,
    public channel: string,
    public responsibleOrganization: string,
    public projectId: string,
    public project: Project | undefined,
    public status: ComplaintStatus,
    public resolutionSummary: string,
    public resolutionDate: Date,
    public satisfactionLevel: string,
    public createdAt: Date,
    public duration: string,
    public forwarddate: string,
    public forwardReason: string,
    public forwardTo: string,
    public resolutionJustification: string,
    public resolutionSolvedBy: string,
    public attachment: string,
    public username: string
  ) { }

}

export enum ComplaintStatus {
  NotSolved = "Não Resolvida",
  Forwarded = "Encaminhada",
  Solved = "Resolvidas",
  ResolutionTime = "Em Resolução",
}