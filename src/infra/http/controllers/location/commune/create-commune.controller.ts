import {
  Controller,
  Post,
  Body,
  HttpStatus,
  Res
} from '@nestjs/common';
import { z } from "zod";
import { Response } from "express";
import { AddCommuneUseCase } from '@/domain/location/application/use-cases/commune/create-commune.use-case';
import { Public } from '@/infra/auth/public';
import { AlreadyExistError } from '@/core/errors/errors/already-exist-error';

const communeSchema = z.object({
  name: z
    .string({
      required_error: "Tens de informar o nome da comuna",
    }),
  municipalityId: z
    .string({
      required_error: "Tens de informar o ID do município",
    }),
});

@Controller('communes')
@Public()
export class AddCommunesController {
  constructor(private createCommuneUseCase: AddCommuneUseCase) { }

  @Post()
  async create(
    @Body() createCommuneDto,
    @Res() response: Response
  ) {
    try {
      const {
        name,
        municipalityId
      } = communeSchema.parse(createCommuneDto);

      const result = await this.createCommuneUseCase.execute({ name, municipalityId })
      
      if (result.isLeft()) {
        const error = result.value;

        if (error.constructor === AlreadyExistError)
          return response.status(HttpStatus.BAD_REQUEST).json({
            message: "Já existe uma comuna com este nome"
          })

        return response.status(HttpStatus.BAD_REQUEST).json({
          message: error.message
        })
      }

      return response.status(HttpStatus.CREATED).json({
        message: "comuna criado com sucesso!"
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
