import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IPermissionRepository } from "../../repositories/permission.repository";
import { Permission } from "@/domain/users/enterprise/permission";

interface UpdatePermissionUseCaseRequest {
  id: string
  action: string
  description: string
}

type UpdatePermissionUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class UpdatePermissionUseCase {
  constructor(
    private permissionRepository: IPermissionRepository
  ) { }

  async execute({
    id,
    action,
    description
  }: UpdatePermissionUseCaseRequest): Promise<UpdatePermissionUseCaseResponse> {
    const existPermission = await this.permissionRepository.findById(id)

    if (!existPermission) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar a provincia para atualizar"))
    }
    
    const permission = new Permission(
      existPermission.id,
      action,
      description
    )

    await this.permissionRepository.update(permission);

    return right(null);
  }
}
