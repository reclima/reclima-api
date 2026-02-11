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

const complaintSchema = z.object({
  status: z
    .string({
      required_error: "Tens de informar o status do complainto",
    }),
});

@Controller('complaints')
@Public()
export class UpdateComplaintStatusController {
  constructor(private updateComplaintStatusUseCase: UpdateComplaintStatusUseCase) { }

  @Put(':id/status')
  async update(
    @Param('id') id: string,
    @Body() updateComplaintStatusDto,
    @Res() response: Response,
  ) {
    try {
      const {
        status
      } = complaintSchema.parse(updateComplaintStatusDto);

      let finalStatus = status as ComplaintStatus
      const result = await this.updateComplaintStatusUseCase.execute({
        id,
        status: finalStatus 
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
