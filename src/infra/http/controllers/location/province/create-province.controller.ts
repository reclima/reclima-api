import {
  Controller,
  Post,
  Body,
  HttpStatus,
  Res
} from '@nestjs/common';
import { z } from "zod";
import { Response } from "express";
import { AddProvinceUseCase } from '@/domain/location/application/use-cases/province/create-province.use-case';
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
export class AddProvincesController {
  constructor(private createProvinceUseCase: AddProvinceUseCase) { }

  @Post()
  async create(
    @Body() createProvinceDto,
    @Res() response: Response
  ) {
    try {
      const {
        name
      } = provinceSchema.parse(createProvinceDto);

      const result = await this.createProvinceUseCase.execute({ name })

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

      return response.status(HttpStatus.CREATED).json({
        message: "Provincia criada com sucesso!"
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
