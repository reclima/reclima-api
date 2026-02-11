import { AuditorProfile } from "@/domain/users/enterprise/auditor-profile";
import { Project } from "./project";

export class Auditor {
  constructor(
    public id: string,
    public firstName: string,
    public lastName: string,
    public profileId: string,
    public phone: string,
    public email: string,
    public username: string,
    public password: string,
    public isFirstTime: boolean,
    public createdAt: Date,
    public position: string,
    public listProjectsId: string[],
    public listProjects: Project[],
    public profile?: AuditorProfile
  ) { }

}

export enum AuditorRole {
  Super = "Super",
  Fiscal = "Fiscal",
  Supervisor = "Supervisor",
  PontoFocal = "PontoFocal"
}