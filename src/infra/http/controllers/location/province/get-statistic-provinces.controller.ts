import {
  Controller,
  Get,
  Body,
  HttpStatus,
  Res,
  Query
} from '@nestjs/common';
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { FetchProvincesStatisticUseCase } from '@/domain/location/application/use-cases/province/fetch-provinces-statistic.use-case';

@Controller('provinces-statistics')
@Public()
export class FetchProvincesStatistic {
  constructor(private fetchProvincesStatisticUseCase: FetchProvincesStatisticUseCase) { }

  @Get()
  async fetchAll(
    @Res() response: Response,
  ) {
    try {

      const responseProvinces = await this.fetchProvincesStatisticUseCase.execute();

      return response.status(HttpStatus.OK).json(responseProvinces.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }

}
