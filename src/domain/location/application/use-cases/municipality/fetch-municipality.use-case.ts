import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";
import { randomUUID } from "crypto";

import { Municipality } from "@/domain/location/enterprise/municipality";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IMunicipalitiesRepository } from "../../repositories/municipality.repository";
import { Pagination } from "@/core/repositories/pagination-params";

interface FetchAllMunicipalityUseCaseRequest {
  page: number;
  limit: number;
  name: string;
  provinceId: string
  orderBy: 'asc' | 'desc';
}

type FetchAllMunicipalityUseCaseResponse = Either<
  ResourceNotFoundError,
  Pagination<Municipality>
>

@Injectable()
export class FetchAllMunicipalityUseCase {
  constructor(
    private municipalitiesRepository: IMunicipalitiesRepository
  ) { }

  async execute({
    name,
    limit,
    orderBy,
    page,
    provinceId
  }: FetchAllMunicipalityUseCaseRequest): Promise<FetchAllMunicipalityUseCaseResponse> {
    const municipalityPagination = await this.municipalitiesRepository.findAll({
      name,
      limit,
      orderBy,
      page,
      provinceId
    })

    return right(municipalityPagination);
  }
}
