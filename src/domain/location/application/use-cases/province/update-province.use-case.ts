import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Province } from "@/domain/location/enterprise/province";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IProvincesRepository } from "../../repositories/province.repository";
import { AlreadyExistError } from "@/core/errors/errors/already-exist-error";

interface UpdateProvinceUseCaseRequest {
  id: string
  name: string
}

type UpdateProvinceUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class UpdateProvinceUseCase {
  constructor(
    private provincesRepository: IProvincesRepository
  ) { }

  async execute({
    id,
    name
  }: UpdateProvinceUseCaseRequest): Promise<UpdateProvinceUseCaseResponse> {
    const exitProvince = await this.provincesRepository.findById(id)

    if (!exitProvince) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar a provincia para atualizar"))
    }
    const exitWithProvinceName = await this.provincesRepository.findByName(name)
    if (exitWithProvinceName && exitWithProvinceName.id != id) {
      return left(new AlreadyExistError("Já existe uma provincia com este nome"))
    }

    const province = new Province(exitProvince.id, name, [])

    await this.provincesRepository.update(province);

    return right(null);
  }
}
