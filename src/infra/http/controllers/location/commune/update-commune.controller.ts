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
import { UpdateCommuneUseCase } from '@/domain/location/application/use-cases/commune/update-commune.use-case';
import { AlreadyExistError } from '@/core/errors/errors/already-exist-error';
import { Public } from '@/infra/auth/public';

const communeSchema = z.object({
  name: z
    .string({
      required_error: "Tens de informar o nome da comuna",
    }),
});

@Controller('communes')
@Public()
export class UpdateCommunesController {
  constructor(private updateCommuneUseCase: UpdateCommuneUseCase) { }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateCommuneDto,
    @Res() response: Response,
  ) {
    try {
      const { name } = communeSchema.parse(updateCommuneDto);

      const result = await this.updateCommuneUseCase.execute({ id, name });
      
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
