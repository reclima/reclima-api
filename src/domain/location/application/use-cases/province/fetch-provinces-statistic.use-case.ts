import {
  Either,
  right
} from "@/core/either";
import { Injectable } from "@nestjs/common";

import { ResourceNotFoundError } from "@/core/errors/errors/resource-not-found-error";
import { IProvincesRepository } from "../../repositories/province.repository";
import { IMunicipalitiesRepository } from "../../repositories/municipality.repository";
import { INeighborhoodsRepository } from "../../repositories/neighborhood.repository";
import { ICommunesRepository } from "../../repositories/commune.repository";

type FetchProvincesStatisticUseCaseResponse = Either<
  ResourceNotFoundError,
  {
    totalProvince: number
    totalMunicipality: number
    totalNeighborhood: number
    totalCommune: number
  }
>

@Injectable()
export class FetchProvincesStatisticUseCase {
  constructor(
    private provincesRepository: IProvincesRepository,
    private municipalityRepository: IMunicipalitiesRepository,
    private neighborhoodRepository: INeighborhoodsRepository,
    private communeRepository: ICommunesRepository
  ) { }

  async execute(): Promise<FetchProvincesStatisticUseCaseResponse> {
    const totalProvince = await this.provincesRepository.count()
    const totalMunicipality = await this.municipalityRepository.count()
    const totalNeighborhood = await this.neighborhoodRepository.count()
    const totalCommune = await this.communeRepository.count()

    return right({
      totalProvince,
      totalMunicipality,
      totalNeighborhood,
      totalCommune
    });
  }
}
