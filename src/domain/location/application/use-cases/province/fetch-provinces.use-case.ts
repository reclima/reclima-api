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
import { Pagination } from "@/core/repositories/pagination-params";

interface FetchAllProvinceUseCaseRequest {
  page: number;
  limit: number;
  name: string;
  orderBy: 'asc' | 'desc';
}

type FetchAllProvinceUseCaseResponse = Either<
  ResourceNotFoundError,
  Pagination<Province>
>

@Injectable()
export class FetchAllProvinceUseCase {
  constructor(
    private provincesRepository: IProvincesRepository
  ) { }

  async execute({
    name,
    limit,
    orderBy,
    page
  }: FetchAllProvinceUseCaseRequest): Promise<FetchAllProvinceUseCaseResponse> {
    const provincePagination = await this.provincesRepository.findAll({
      name,
      limit,
      orderBy,
      page
    })

    return right(provincePagination);
  }
}
