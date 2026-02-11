import {
  Controller,
  Post,
  Body,
  HttpStatus,
  Res
} from '@nestjs/common';
import { z } from "zod";
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { AlreadyExistError } from '@/core/errors/errors/already-exist-error';
import { AddComplaintUseCase } from '@/domain/project/application/use-cases/complaint/create-complaint.use-case';
import { AddComplaintActivityUseCase } from '@/domain/project/application/use-cases/complaint-activity/create-complaint-activity.use-case';

const complaintSchema = z.object({
  username: z
    .string({
      required_error: "Tens de informar o nome do usuário relacionado ao complainto",
    }),
  complaintId: z
    .string({
      required_error: "Tens de informar o ID do complainto",
    }),
  description: z
    .string({
      required_error: "Tens de informar a descrição do complainto",
    }),
});

@Controller('complaint-activities')
@Public()
export class AddComplaintActivitiesController {
  constructor(private addComplaintActivityUseCase: AddComplaintActivityUseCase) { }

  @Post()
  async create(
    @Body() createComplaintDto,
    @Res() response: Response
  ) {
    try {
      const {
        complaintId,
        description,
        username
      } = complaintSchema.parse(createComplaintDto);

      const result = await this.addComplaintActivityUseCase.execute({
        complaintId,
        description,
        username
      })

      if (result.isLeft()) {
        const error = result.value;

        if (error.constructor === AlreadyExistError)
          return response.status(HttpStatus.BAD_REQUEST).json({
            message: "Já existe uma actividade da reclamação com este nome"
          })

        return response.status(HttpStatus.BAD_REQUEST).json({
          message: error.message
        })
      }

      return response.status(HttpStatus.CREATED).json({
        message: "actividade da reclamação criada com sucesso!"
      })
    } catch (error) {
      if (error instanceof z.ZodError) {
        const formattedErrors = error.errors.map(err => ({
          field: err.path[0],
          message: err.message,
        }));

        return response.status(HttpStatus.BAD_REQUEST).json({
          message: 'Erro de validação.',
          errors: formattedErrors
        });
      }

      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }
}
