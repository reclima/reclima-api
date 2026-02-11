import {
  Controller,
  HttpStatus,
  Res,
  Get,
  Param
} from '@nestjs/common';
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { FetchComplaintStatusUseCase } from '@/domain/project/application/use-cases/complaint/fetch-complaint-status.use-case';

@Controller('complaints')
@Public()
export class FetchComplaintStatusController {
  constructor(private fetchComplaintStatusUseCase: FetchComplaintStatusUseCase) { }

  @Get(':code/status')
  async findOne(
    @Param('code') code: string,
    @Res() response: Response,
  ) {
    try {
      const complaint = await this.fetchComplaintStatusUseCase.execute({ code });

      if (complaint.isLeft()) {
        return response.status(HttpStatus.NOT_FOUND).json({
          message: 'Reclamação não encontrada.',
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