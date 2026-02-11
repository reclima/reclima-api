import {
  Either,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IPermissionRepository } from "../../repositories/permission.repository";
import { Permission } from "@/domain/users/enterprise/permission";

interface CreatePermissionUseCaseRequest {
  action: string,
  description: string
}

type CreatePermissionUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class CreatePermissionUseCase {
  constructor(
    private permissionRepository: IPermissionRepository
  ) { }

  async execute({
    action,
    description
  }: CreatePermissionUseCaseRequest): Promise<CreatePermissionUseCaseResponse> {
    
    const permission = new Permission(
      randomUUID(),
      action,
      description
    )

    await this.permissionRepository.create(permission);

    return right(null);
  }
}
