import {
  Controller,
  Get,
  HttpStatus,
  Res,
  Query
} from '@nestjs/common';
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { FetchAllProjectUseCase } from '@/domain/project/application/use-cases/projects/fetch-projects.use-case';

@Controller('projects')
@Public()
export class FetchProjectsController {
  constructor(private fetchAllProjectUseCase: FetchAllProjectUseCase) { }

  @Get()
  async fetchAll(
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('orderBy') orderBy = 'asc',
    @Query('name') name = '',
    @Query('code') code = '',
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

      const responseProjects = await this.fetchAllProjectUseCase.execute({
        limit: limitNumber,
        name,
        orderBy,
        page: pageNumber,
        code
      });

      return response.status(HttpStatus.OK).json(responseProjects.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }

}
