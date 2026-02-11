import {
  Controller,
  Body,
  HttpStatus,
  Res,
  Put,
  Param
} from '@nestjs/common';
import { z } from "zod";
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { AuditorResetPasswordUseCase } from '@/domain/project/application/use-cases/auditor/auditor-reset-password.use-case';

@Controller('auditors')
@Public()
export class AuditorResetPasswordController {
  constructor(private auditorResetPasswordUseCase: AuditorResetPasswordUseCase) { }

  @Put(':id/reset-password')
  async update(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const result = await this.auditorResetPasswordUseCase.execute({
        id,
      });

      if (result.isLeft()) {
        const error = result.value;
        return response.status(HttpStatus.BAD_REQUEST).json({
          message: error.message
        })
      }

      return response.status(HttpStatus.OK).json({
        message: 'Senha atualizado com sucesso!',
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        const formattedErrors = error.errors.map((err) => ({
          field: err.path[0],
          message: err.message,
        }));

        return response.status(HttpStatus.BAD_REQUEST).json({
          message: 'Erro de validação.',
          errors: formattedErrors,
        });
      }

      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }

}
