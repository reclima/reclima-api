import {
  Controller,
  Body,
  HttpStatus,
  Res,
  Param,
  Delete
} from '@nestjs/common';
import { Response } from "express";
import { DeleteMunicipalityUseCase } from '@/domain/location/application/use-cases/municipality/delete-municipality.use-case';
import { Public } from '@/infra/auth/public';

@Controller('municipalities')
@Public()
export class DeleteMunicipalityController {
  constructor(private deleteMunicipalityUseCase: DeleteMunicipalityUseCase) { }

  @Delete(':id')
  async findOne(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const municipality = await this.deleteMunicipalityUseCase.execute({ id });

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