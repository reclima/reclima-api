import {
  Controller,
  Body,
  HttpStatus,
  Res,
  Get,
  Param
} from '@nestjs/common';
import { Response } from "express";
import { FetchProvinceByIdUseCase } from '@/domain/location/application/use-cases/province/fetch-province-by-id.use-case';
import { Public } from '@/infra/auth/public';

@Controller('provinces')
@Public()
export class FetchProvinceByIdController {
  constructor(private fetchProvinceByIdUseCase: FetchProvinceByIdUseCase) { }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const province = await this.fetchProvinceByIdUseCase.execute({ id });

      if (province.isLeft()) {
        return response.status(HttpStatus.NOT_FOUND).json({
          message: 'Provincia não encontrada.',
        });
      }

      return response.status(HttpStatus.OK).json(province.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }
}