import {
  Controller,
  HttpStatus,
  Res,
  Get,
  Param
} from '@nestjs/common';
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { FetchComplaintActivityByIdUseCase } from '@/domain/project/application/use-cases/complaint-activity/fetch-complaint-activity-by-id.use-case';

@Controller('complaint-activities')
@Public()
export class FetchComplaintActivityByIdController {
  constructor(private fetchComplaintByIdUseCase: FetchComplaintActivityByIdUseCase) { }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const complaint = await this.fetchComplaintByIdUseCase.execute({ id });

      if (complaint.isLeft()) {
        return response.status(HttpStatus.NOT_FOUND).json({
          message: 'Actividade não encontrada.',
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