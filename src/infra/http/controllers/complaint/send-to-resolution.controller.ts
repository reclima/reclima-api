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
import { AlreadyExistError } from '@/core/errors/errors/already-exist-error';
import { UpdateComplaintStatusUseCase } from '@/domain/project/application/use-cases/complaint/update-complaint-status.use-case';
import { ComplaintStatus } from '@/domain/project/enterprise/complaint';

@Controller('complaints')
@Public()
export class SendToResolutionStatusController {
  constructor(private updateComplaintStatusUseCase: UpdateComplaintStatusUseCase) { }

  @Put(':id/resolution')
  async update(
    @Param('id') id: string,
    @Body() updateComplaintStatusDto,
    @Res() response: Response,
  ) {
    let status = ComplaintStatus.ResolutionTime

    try {
      const result = await this.updateComplaintStatusUseCase.execute({
        id,
        status
      });

      if (result.isLeft()) {
        const error = result.value;

        if (error.constructor === AlreadyExistError)
          return response.status(HttpStatus.BAD_REQUEST).json({
            message: "Já existe um provincia com este nome"
          })

        return response.status(HttpStatus.BAD_REQUEST).json({
          message: error.message
        })
      }

      return response.status(HttpStatus.OK).json({
        message: 'Provincia atualizada com sucesso!',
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
