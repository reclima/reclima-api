import { FetchAllMunicipalityUseCase } from '@/domain/location/application/use-cases/municipality/fetch-municipality.use-case';
import { Public } from '@/infra/auth/public';
import {
  Controller,
  Get,
  Body,
  HttpStatus,
  Res,
  Query
} from '@nestjs/common';
import { Response } from "express";

@Controller('municipalities')
@Public()
export class FetchMunicipalitiesController {
  constructor(private fetchAllMunicipalityUseCase: FetchAllMunicipalityUseCase) { }

  @Get()
  async fetchAll(
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('orderBy') orderBy = 'asc',
    @Query('name') name = '',
    @Query('provinceId') provinceId = "",
    @Res() response: Response,
  ) {
    try {
      const pageNumber = parseInt(page, 10);
      const limitNumber = parseInt(limit, 10);

      if (isNaN(pageNumber) || isNaN(limitNumber) || pageNumber <= 0 || limitNumber <= 0) {
        return response.status(HttpStatus.BAD_REQUEST).json({
          message: 'Parâmetros de página ou limite inválidos.',
        });
      }

      if (orderBy !== 'asc' && orderBy !== 'desc') {
        return response.status(HttpStatus.BAD_REQUEST).json({
          message: "O parâmetro 'orderBy' deve ser 'asc' ou 'desc'.",
        });
      }

      const responseMunicipalities = await this.fetchAllMunicipalityUseCase.execute({
        limit: limitNumber,
        name,
        orderBy,
        page: pageNumber,
        provinceId
      });

      return response.status(HttpStatus.OK).json(responseMunicipalities.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }

}
