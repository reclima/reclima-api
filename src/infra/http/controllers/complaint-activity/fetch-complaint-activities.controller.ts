import {
  Controller,
  Get,
  HttpStatus,
  Res,
  Query
} from '@nestjs/common';
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { FetchComplaintActivitiesUseCase } from '@/domain/project/application/use-cases/complaint-activity/fetch-complaint-activities.use-case';

@Controller('complaint-activities')
@Public()
export class FetchComplaintActivitiesController {
  constructor(private fetchComplaintActivitiesUseCase: FetchComplaintActivitiesUseCase) { }

  @Get()
  async fetchAll(
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('orderBy') orderBy = 'asc',
    @Query('username') username = '',
    @Query('complaintId') complaintId = '',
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

      const responseComplaints = await this.fetchComplaintActivitiesUseCase.execute({
        limit: limitNumber,
        username,
        orderBy,
        page: pageNumber,
        complaintId
      });

      return response.status(HttpStatus.OK).json(responseComplaints.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }

}
