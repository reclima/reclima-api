
import { FetchAllCommuneUseCase } from '@/domain/location/application/use-cases/commune/fech-commune.use-case';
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

@Controller('communes')
@Public()
export class FetchCommunesController {
  constructor(private fetchAllCommuneUseCase: FetchAllCommuneUseCase) { }

  @Get()
  async fetchAll(
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('orderBy') orderBy = 'asc',
    @Query('name') name = '',
    @Query('municipalityId') municipalityId = "",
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

      const responseCommunes = await this.fetchAllCommuneUseCase.execute({
        limit: limitNumber,
        name,
        orderBy,
        page: pageNumber,
        municipalityId
      });

      return response.status(HttpStatus.OK).json(responseCommunes.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }

}
