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
import { FetchAuditorProfilesUseCase } from '@/domain/users/application/use-cases/auditor-profile/fetch-auditor-profiles.use-case';

@Controller('auditor-profiles')
@Public()
export class FetchAuditorProfilesController {
  constructor(private fetchAuditorProfilesUseCase: FetchAuditorProfilesUseCase) { }

  @Get()
  async fetchAll(
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('orderBy') orderBy = 'asc',
    @Query('name') name = '',
    @Res() response: Response,
  ) {
    console.log("entrou aqui")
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

      const responseAuditors = await this.fetchAuditorProfilesUseCase.execute({
        limit: limitNumber,
        name,
        orderBy,
        page: pageNumber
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
