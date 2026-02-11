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
import { FetchAuditorProfileByIdUseCase } from '@/domain/users/application/use-cases/auditor-profile/fetch-auditor-profile-by-id.use-case';

@Controller('auditor-profiles')
@Public()
export class FetchAuditorProfileByIdController {
  constructor(private fetchAuditorProfileByIdUseCase: FetchAuditorProfileByIdUseCase) { }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const auditor = await this.fetchAuditorProfileByIdUseCase.execute({ id });

      if (auditor.isLeft()) {
        return response.status(HttpStatus.NOT_FOUND).json({
          message: 'Auditoro não encontrada.',
        });
      }

      return response.status(HttpStatus.OK).json(auditor.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }
}