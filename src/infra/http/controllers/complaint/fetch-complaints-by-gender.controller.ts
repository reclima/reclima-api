import {
  Controller,
  HttpStatus,
  Res,
  Get,
  Query
} from '@nestjs/common';
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { FetchComplaintsByGenderUseCase } from '@/domain/project/application/use-cases/complaint/fetch-complaints-by-gender.use-case';

@Controller('complaints-statistics')
@Public()
export class FetchComplaintsByGenderController {
  constructor(private FetchComplaintsByGenderUseCase: FetchComplaintsByGenderUseCase) { }

  @Get("gender")
  async findOne(
    @Res() response: Response,
  ) {
    try {
      const result = await this.FetchComplaintsByGenderUseCase.execute();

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