import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IPermissionRepository } from "../../repositories/permission.repository";

interface DeletePermissionUseCaseRequest {
  id: string
}

type DeletePermissionUseCaseResponse = Either<
  ResourceNotFoundError,
  boolean
>

@Injectable()
export class DeletePermissionUseCase {
  constructor(
    private permissionRepository: IPermissionRepository
  ) { }

  async execute({
    id
  }: DeletePermissionUseCaseRequest): Promise<DeletePermissionUseCaseResponse> {
    const auditor = await this.permissionRepository.delete(id)
    
    if (!auditor) {
      return left(new ResourceNotFoundError("Não foi possivel eliminar a permissão"))
    }

    return right(auditor);
  }
}
