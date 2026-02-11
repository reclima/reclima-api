import { Pagination } from "@/core/repositories/pagination-params";
import { Project } from "../../enterprise/project";

export abstract class IProjectsRepository {
  abstract delete(id: string): Promise<boolean>
  abstract findById(projectId: string): Promise<Project | null>
  abstract findByName(name: string): Promise<Project | null>
  abstract findByCode(code: string): Promise<Project | null>
  abstract findAll(filters: {
    name: string,
    code: string,
    page: number,
    limit: number,
    orderBy: 'asc' | 'desc'
  }): Promise<Pagination<Project>>
  abstract create(project: Project): Promise<void>
  abstract update(project: Project): Promise<void>
}
