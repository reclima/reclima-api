import {
  Controller,
  Body,
  HttpStatus,
  Res,
  Get,
  Param
} from '@nestjs/common';
import { Response } from "express";
import { FetchMunicipalityByIdUseCase } from '@/domain/location/application/use-cases/municipality/fetch-municipality-by-id.use-case';
import { Public } from '@/infra/auth/public';

@Controller('municipalities')
@Public()
export class FetchMunicipalityByIdController {
  constructor(private fetchMunicipalityByIdUseCase: FetchMunicipalityByIdUseCase) { }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const municipality = await this.fetchMunicipalityByIdUseCase.execute({ id });

      if (municipality.isLeft()) {
        return response.status(HttpStatus.NOT_FOUND).json({
          message: 'Municipio não encontrada.',
        });
      }

      return response.status(HttpStatus.OK).json(municipality.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }
}