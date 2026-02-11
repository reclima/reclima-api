import {
  Controller,
  Body,
  HttpStatus,
  Res,
  Get,
  Param
} from '@nestjs/common';
import { Response } from "express";
import { FetchNeighborhoodByIdUseCase } from '@/domain/location/application/use-cases/neighborhood/fetch-neighborhood-by-id.use-case';
import { Public } from '@/infra/auth/public';

@Controller('neighborhoods')
@Public()
export class FetchNeighborhoodByIdController {
  constructor(private fetchNeighborhoodByIdUseCase: FetchNeighborhoodByIdUseCase) { }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const neighborhood = await this.fetchNeighborhoodByIdUseCase.execute({ id });

      if (neighborhood.isLeft()) {
        return response.status(HttpStatus.NOT_FOUND).json({
          message: 'Municipio não encontrada.',
        });
      }

      return response.status(HttpStatus.OK).json(neighborhood.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }
}