import {
  Controller,
  HttpStatus,
  Res,
  Get,
  Query
} from '@nestjs/common';
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { FetchComplaintStatisticsUseCase } from '@/domain/project/application/use-cases/complaint/fetch-complaints-statistic.use-case';

@Controller('complaints-statistics')
@Public()
export class FetchComplaintStatisticsController {
  constructor(private fetchComplaintStatisticsUseCase: FetchComplaintStatisticsUseCase) { }

  @Get()
  async findOne(
    @Query("projectId") projectId: string,
    @Res() response: Response,
  ) {
    try {
      const result = await this.fetchComplaintStatisticsUseCase.execute({
        projectId
      });

      if (result.isLeft()) {
        return response.status(HttpStatus.NOT_FOUND).json({
          message: 'Complainto não encontrada.',
        });
      }
 
      return response.status(HttpStatus.OK).json(result.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }
}