import {
  Controller,
  HttpStatus,
  Res,
  Get,
  Param
} from '@nestjs/common';
import { Response } from "express";
import { FetchCommuneByIdUseCase } from '@/domain/location/application/use-cases/commune/fetch-commune-by-id.use-case';
import { Public } from '@/infra/auth/public';

@Controller('communes')
@Public()
export class FetchCommuneByIdController {
  constructor(private fetchCommuneByIdUseCase: FetchCommuneByIdUseCase) { }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const commune = await this.fetchCommuneByIdUseCase.execute({ id });

      if (commune.isLeft()) {
        return response.status(HttpStatus.NOT_FOUND).json({
          message: 'Comuna não encontrada.',
        });
      }

      return response.status(HttpStatus.OK).json(commune.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }
}