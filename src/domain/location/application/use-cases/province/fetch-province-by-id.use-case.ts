import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Province } from "@/domain/location/enterprise/province";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IProvincesRepository } from "../../repositories/province.repository";

interface FetchProvinceByIdUseCaseRequest {
  id: string
}

type FetchProvinceByIdUseCaseResponse = Either<
  ResourceNotFoundError,
  Province | null
>

@Injectable()
export class FetchProvinceByIdUseCase {
  constructor(
    private provincesRepository: IProvincesRepository
  ) { }

  async execute({
    id
  }: FetchProvinceByIdUseCaseRequest): Promise<FetchProvinceByIdUseCaseResponse> {
    const province = await this.provincesRepository.findById(id)

    if (!province) {
      return left(new ResourceNotFoundError("Não foi possivel encontrar a provincia para atualizar"))
    }

    return right(province);
  }
}
