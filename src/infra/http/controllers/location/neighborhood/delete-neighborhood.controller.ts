import {
  Controller,
  Body,
  HttpStatus,
  Res,
  Get,
  Param,
  Delete
} from '@nestjs/common';
import { Response } from "express";
import { DeleteNeighborhoodUseCase } from '@/domain/location/application/use-cases/neighborhood/delete-neighborhood.use-case';
import { Public } from '@/infra/auth/public';

@Controller('neighborhoods')
@Public()
export class DeleteNeighborhoodController {
  constructor(private deleteNeighborhoodUseCase: DeleteNeighborhoodUseCase) { }

  @Delete(':id')
  async findOne(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const neighborhood = await this.deleteNeighborhoodUseCase.execute({ id });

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