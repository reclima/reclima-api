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
import { FetchAuditorByIdUseCase } from '@/domain/project/application/use-cases/auditor/fetch-auditor-by-id.use-case';

@Controller('auditors')
@Public()
export class FetchAuditorByIdController {
  constructor(private fetchAuditorByIdUseCase: FetchAuditorByIdUseCase) { }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const auditor = await this.fetchAuditorByIdUseCase.execute({ id });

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