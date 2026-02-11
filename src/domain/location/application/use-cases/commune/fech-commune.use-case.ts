import {
  Either,
  left,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { Commune } from "@/domain/location/enterprise/commune";
import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { ICommunesRepository } from "../../repositories/commune.repository";
import { Pagination } from "@/core/repositories/pagination-params";

interface FetchAllCommuneUseCaseRequest {
  page: number;
  limit: number;
  name: string;
  municipalityId: string
  orderBy: 'asc' | 'desc';
}

type FetchAllCommuneUseCaseResponse = Either<
  ResourceNotFoundError,
  Pagination<Commune>
>

@Injectable()
export class FetchAllCommuneUseCase {
  constructor(
    private communesRepository: ICommunesRepository
  ) { }

  async execute({
    name,
    limit,
    orderBy,
    page,
    municipalityId
  }: FetchAllCommuneUseCaseRequest): Promise<FetchAllCommuneUseCaseResponse> {
    const communePagination = await this.communesRepository.findAll({
      name,
      limit,
      orderBy,
      page,
      municipalityId
    })

    return right(communePagination);
  }
}
