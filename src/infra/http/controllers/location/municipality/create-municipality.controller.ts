import {
  Controller,
  Post,
  Body,
  HttpStatus,
  Res
} from '@nestjs/common';
import { z } from "zod";
import { Response } from "express";
import { AddMunicipalityUseCase } from '@/domain/location/application/use-cases/municipality/create-municipality.use-case';
import { Public } from '@/infra/auth/public';
import { AlreadyExistError } from '@/core/errors/errors/already-exist-error';

const municipalitySchema = z.object({
  name: z
    .string({
      required_error: "Tens de informar o nome do município",
    }),
  provinceId: z
    .string({
      required_error: "Tens de informar o ID da província",
    }),
});

@Controller('municipalities')
@Public()
export class AddMunicipalitiesController {
  constructor(private createMunicipalityUseCase: AddMunicipalityUseCase) { }

  @Post()
  async create(
    @Body() createMunicipalityDto,
    @Res() response: Response
  ) {
    try {
      const {
        name,
        provinceId
      } = municipalitySchema.parse(createMunicipalityDto);

      const result = await this.createMunicipalityUseCase.execute({ name, provinceId })
      
      if (result.isLeft()) {
        const error = result.value;

        if (error.constructor === AlreadyExistError)
          return response.status(HttpStatus.BAD_REQUEST).json({
            message: "Já existe um municipio com este nome"
          })

        return response.status(HttpStatus.BAD_REQUEST).json({
          message: error.message
        })
      }

      return response.status(HttpStatus.CREATED).json({
        message: "municipio criado com sucesso!"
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
