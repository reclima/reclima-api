import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";

import { Province } from "@/domain/location/enterprise/province";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IProvincesRepository } from "../../repositories/province.repository";
import { AlreadyExistError } from "@/core/errors/errors/already-exist-error";

interface AddProvinceUseCaseRequest {
  name: string
}

type AddProvinceUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class AddProvinceUseCase {
  constructor(
    private provincesRepository: IProvincesRepository
  ) { }

  async execute({
    name
  }: AddProvinceUseCaseRequest): Promise<AddProvinceUseCaseResponse> {
    const exitProvince = await this.provincesRepository.findByName(name)

    if (exitProvince) {
      return left(new AlreadyExistError("Já existe uma provincia com este nome"))
    }

    const province = new Province(randomUUID(), name, [])

    await this.provincesRepository.create(province);

    return right(null);
  }
}
