import {
  Controller,
  Get,
  HttpStatus,
  Res,
  Query
} from '@nestjs/common';
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { FetchAllComplaintUseCase } from '@/domain/project/application/use-cases/complaint/fetch-complaints.use-case';

@Controller('complaints')
@Public()
export class FetchComplaintsController {
  constructor(private fetchAllComplaintUseCase: FetchAllComplaintUseCase) { }

  @Get()
  async fetchAll(
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('orderBy') orderBy = 'asc',
    @Query('name') name = '',
    @Query('code') code = '',
    @Query('status') status = '',
    @Query('projectId') projectId = '',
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

      const responseComplaints = await this.fetchAllComplaintUseCase.execute({
        limit: limitNumber,
        name,
        orderBy,
        page: pageNumber,
        code,
        projectId,
        status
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
