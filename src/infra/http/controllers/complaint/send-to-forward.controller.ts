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

import { SendComplaintToForwardStatusUseCase } from '@/domain/project/application/use-cases/complaint/send-complaint-to-forward-status.use-case';

const complaintSchema = z.object({
  reason: z
    .string({
      required_error: "Tens de informar o motivo do complainto",
    }),
  date: z
    .string({
      required_error: "Tens de informar a data do complainto",
    })
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Data inválida. Certifique-se de que está no formato correto.",
    })
    .transform((val) => new Date(val)),
  forwardTo: z
    .string({
      required_error: "Tens de informar para quem o complainto será encaminhado",
    }),
});

@Controller('complaints')
@Public()
export class SendToForwardStatusController {
  constructor(private sendComplaintToForwardStatusUseCase: SendComplaintToForwardStatusUseCase) { }

  @Put(':id/forward')
  async update(
    @Param('id') id: string,
    @Body() updateComplaintStatusDto,
    @Res() response: Response,
  ) {
    try {
      const {
        date,
        forwardTo,
        reason
      } = complaintSchema.parse(updateComplaintStatusDto);

      let data = date.toDateString()

      const result = await this.sendComplaintToForwardStatusUseCase.execute({
        id,
        date: data,
        forwardTo,
        reason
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
