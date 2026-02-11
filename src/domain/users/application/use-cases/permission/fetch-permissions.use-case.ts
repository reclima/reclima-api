import {
  Either,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { Pagination } from "@/core/repositories/pagination-params";
import { IPermissionRepository } from "../../repositories/permission.repository";
import { Permission } from "@/domain/users/enterprise/permission";

interface FetchPermissionsUseCaseRequest {
  page: number;
  limit: number;
  name: string;
  orderBy: 'asc' | 'desc';
}

type FetchPermissionsUseCaseResponse = Either<
  ResourceNotFoundError,
  Pagination<Permission>
>

@Injectable()
export class FetchPermissionsUseCase {
  constructor(
    private permissionRepository: IPermissionRepository
  ) { }

  async execute({
    name,
    limit,
    orderBy,
    page
  }: FetchPermissionsUseCaseRequest): Promise<FetchPermissionsUseCaseResponse> {
    const permissions = await this.permissionRepository.findAll({
      name,
      limit,
      orderBy,
      page
    })

    return right(permissions);
  }
}
