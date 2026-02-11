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
import { AddProjectUseCase } from '@/domain/project/application/use-cases/projects/create-project.use-case';

const projectSchema = z.object({
  name: z
    .string({
      required_error: "Tens de informar o nome do subprojecto",
    }),
  code: z
    .string({
      required_error: "Tens de informar o codigo do subprojecto",
    }),
  auditor: z
    .string({
      required_error: "Tens de informar o auditor do subprojecto",
    }),
  endDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: 'Data inválida. Certifique-se de que está no formato correto.',
    })
    .transform((val) => new Date(val)),
  startDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: 'Data inválida. Certifique-se de que está no formato correto.',
    })
    .transform((val) => new Date(val)),
  contractor: z
    .string({
      required_error: "Tens de informar o contratante do subprojecto",
    }),
  characteristics: z
    .string({
      required_error: "Tens de informar as características do subprojecto",
    }),
  listNeighborhoodId: z.any(), // Deixa como está, sem validação adicional.
});

@Controller('projects')
@Public()
export class AddProjectsController {
  constructor(private createProjectUseCase: AddProjectUseCase) { }

  @Post()
  async create(
    @Body() createProjectDto,
    @Res() response: Response
  ) {
    try {
      const {
        auditor,
        characteristics,
        code,
        contractor,
        endDate,
        name,
        startDate,
        listNeighborhoodId
      } = projectSchema.parse(createProjectDto);

      const result = await this.createProjectUseCase.execute({
        auditor,
        characteristics,
        code,
        contractor,
        endDate,
        name,
        startDate,
        listNeighborhoodId
      })

      if (result.isLeft()) {
        const error = result.value;

        if (error.constructor === AlreadyExistError)
          return response.status(HttpStatus.BAD_REQUEST).json({
            message: "Já existe um projecto com este nome"
          })

        return response.status(HttpStatus.BAD_REQUEST).json({
          message: error.message
        })
      }

      return response.status(HttpStatus.CREATED).json({
        message: "projecto criada com sucesso!"
      })
    } catch (error) {
      console.log("dados do error: ", error)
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
