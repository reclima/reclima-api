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
import { DeleteAuditorProfileUseCase } from '@/domain/users/application/use-cases/auditor-profile/delete-auditor-profile.use-case';

@Controller('auditor-profiles')
@Public()
export class DeleteAuditorProfileController {
  constructor(private deleteAuditorProfileUseCase: DeleteAuditorProfileUseCase) { }

  @Delete(':id')
  async findOne(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const auditor = await this.deleteAuditorProfileUseCase.execute({ id });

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