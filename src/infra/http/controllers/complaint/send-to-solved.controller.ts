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
import { SetComplaintSolvedUseCase } from '@/domain/project/application/use-cases/complaint/send-complaint-to-solved.use-case';

const complaintSchema = z.object({
  resolutionDate: z
    .string({
      required_error: "Tens de informar a data da resolução do complainto",
    })
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Data inválida. Certifique-se de que está no formato correto.",
    })
    .transform((val) => new Date(val)), // Transforma para objeto Date

  resolutionSolvedBy: z
    .string({
      required_error: "Tens de informar quem resolveu o complainto",
    }),

  resolutionSummary: z
    .string({
      required_error: "Tens de informar o resumo da resolução do complainto",
    }),

  satisfactionLevel: z
    .string({
      required_error: "Tens de informar o nível de satisfação do complainto",
    }),

  resolutionJustification: z
    .string({
      required_error: "Tens de informar a justificativa da resolução do complainto",
    }),
});

@Controller('complaints')
@Public()
export class SetComplaintSolvedController {
  constructor(private setComplaintSolvedUseCase: SetComplaintSolvedUseCase) { }

  @Put(':id/solved')
  async update(
    @Param('id') id: string,
    @Body() setComplaintSolvedDto,
    @Res() response: Response,
  ) {
    try {
      const {
        resolutionDate,
        resolutionSolvedBy,
        resolutionSummary,
        satisfactionLevel,
        resolutionJustification,
      } = complaintSchema.parse(setComplaintSolvedDto);

      let data = resolutionDate.toDateString()

      const result = await this.setComplaintSolvedUseCase.execute({
        id,
        resolutionDate: data,
        resolutionSolvedBy,
        resolutionSummary,
        satisfactionLevel,
        resolutionJustification,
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
