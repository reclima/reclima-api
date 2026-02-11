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
import { UpdateProjectUseCase } from '@/domain/project/application/use-cases/projects/update-project.use-case';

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
      message: "Data inválida. Certifique-se de que está no formato correto.",
    })
    .transform((val) => new Date(val)),
  startDate: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Data inválida. Certifique-se de que está no formato correto.",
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
  listNeighborhoodId: z.any(), // Mantido como está
});

@Controller('projects')
@Public()
export class UpdateProjectsController {
  constructor(private updateProjectUseCase: UpdateProjectUseCase) { }
  
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateProjectDto: any,
    @Res() response: Response,
  ) {
    console.log("entour aqui")
    try {
      const {
        name,
        auditor,
        characteristics,
        code,
        contractor,
        endDate,
        startDate,
        listNeighborhoodId
      } = projectSchema.parse(updateProjectDto);
      
      const result = await this.updateProjectUseCase.execute({
        id,
        auditor,
        characteristics,
        code,
        contractor,
        endDate,
        name,
        startDate,
        listNeighborhoodId
      });
      console.log("dados do result: ", result)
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
      console.log("dados do error: ", error)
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
