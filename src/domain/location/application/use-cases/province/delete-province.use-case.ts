import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Province } from "@/domain/location/enterprise/province";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IProvincesRepository } from "../../repositories/province.repository";

interface DeleteProvinceUseCaseRequest {
  id: string
}

type DeleteProvinceUseCaseResponse = Either<
  ResourceNotFoundError,
  boolean
>

@Injectable()
export class DeleteProvinceUseCase {
  constructor(
    private provincesRepository: IProvincesRepository
  ) { }

  async execute({
    id
  }: DeleteProvinceUseCaseRequest): Promise<DeleteProvinceUseCaseResponse> {
    const province = await this.provincesRepository.delete(id)

    if (!province) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar a provincia para atualizar"))
    }

    return right(province);
  }
}
