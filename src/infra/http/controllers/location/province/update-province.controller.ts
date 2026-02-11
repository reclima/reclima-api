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
import { UpdateProvinceUseCase } from '@/domain/location/application/use-cases/province/update-province.use-case';
import { Public } from '@/infra/auth/public';
import { AlreadyExistError } from '@/core/errors/errors/already-exist-error';

const provinceSchema = z.object({
  name: z
    .string({
      required_error: "Tens de informar o nome da província",
    }),
});

@Controller('provinces')
@Public()
export class UpdateProvincesController {
  constructor(private updateProvinceUseCase: UpdateProvinceUseCase) { }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateProvinceDto,
    @Res() response: Response,
  ) {
    try {
      const { name } = provinceSchema.parse(updateProvinceDto);

      const result = await this.updateProvinceUseCase.execute({ id, name });
      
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
