import {
  Controller,
  Body,
  HttpStatus,
  Res,
  Get,
  Param
} from '@nestjs/common';
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { FetchComplaintByIdUseCase } from '@/domain/project/application/use-cases/complaint/fetch-complaint-by-id.use-case';

@Controller('complaints')
@Public()
export class FetchComplaintByIdController {
  constructor(private fetchComplaintByIdUseCase: FetchComplaintByIdUseCase) { }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const complaint = await this.fetchComplaintByIdUseCase.execute({ id });

      if (complaint.isLeft()) {
        return response.status(HttpStatus.NOT_FOUND).json({
          message: 'Complainto não encontrada.',
        });
      }

      return response.status(HttpStatus.OK).json(complaint.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }
}