import {
  Controller,
  Body,
  HttpStatus,
  Res,
  Param,
  Delete
} from '@nestjs/common';
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { DeleteAuditorUseCase } from '@/domain/project/application/use-cases/auditor/delete-auditor.use-case';

@Controller('auditors')
@Public()
export class DeleteAuditorController {
  constructor(private deleteAuditorUseCase: DeleteAuditorUseCase) { }

  @Delete(':id')
  async findOne(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const auditor = await this.deleteAuditorUseCase.execute({ id });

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