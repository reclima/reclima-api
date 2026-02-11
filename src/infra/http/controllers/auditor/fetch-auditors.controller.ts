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
import { FetchAllAuditorUseCase } from '@/domain/project/application/use-cases/auditor/fetch-auditors.use-case';

@Controller('auditors')
@Public()
export class FetchAuditorsController {
  constructor(private fetchAllAuditorUseCase: FetchAllAuditorUseCase) { }

  @Get()
  async fetchAll(
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('orderBy') orderBy = 'asc',
    @Query('name') name = '',
    @Query('phone') phone = '',
    @Query('email') email = "",
    @Query('username') username = "",
    @Query('projectId') projectId = "",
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
      console.log(projectId)
      const responseAuditors = await this.fetchAllAuditorUseCase.execute({
        limit: limitNumber,
        name,
        orderBy,
        page: pageNumber,
        email,
        phone,
        username,
        projectId
      });

      return response.status(HttpStatus.OK).json(responseAuditors.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }

}
