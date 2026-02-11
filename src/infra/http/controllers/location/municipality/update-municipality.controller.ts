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
import { UpdateMunicipalityUseCase } from '@/domain/location/application/use-cases/municipality/update-municipality.use-case';
import { AlreadyExistError } from '@/core/errors/errors/already-exist-error';
import { Public } from '@/infra/auth/public';

const municipalitySchema = z.object({
  name: z
    .string({
      required_error: "Tens de informar o nome da província",
    }),
});

@Controller('municipalities')
@Public()
export class UpdateMunicipalitiesController {
  constructor(private updateMunicipalityUseCase: UpdateMunicipalityUseCase) { }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateMunicipalityDto,
    @Res() response: Response,
  ) {
    try {
      const { name } = municipalitySchema.parse(updateMunicipalityDto);

      const result = await this.updateMunicipalityUseCase.execute({ id, name });
      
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

      return response.status(HttpStatus.OK).json({
        message: 'municipio atualizada com sucesso!',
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
