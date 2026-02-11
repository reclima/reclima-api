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
import { UpdatePermissionUseCase } from '@/domain/users/application/use-cases/permission/update-permission.use-case';

const auditorSchema = z.object({
  action: z.string().min(1),
  description: z.string().optional(),
});


@Controller('permissions')
@Public()
export class UpdatePermissionController {
  constructor(private updatePermissionUseCase: UpdatePermissionUseCase) { }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updatePermissionDto,
    @Res() response: Response,
  ) {
    try {
      const {
        action,
        description
      } = auditorSchema.parse(updatePermissionDto);

      const result = await this.updatePermissionUseCase.execute({
        id,
        action,
        description: description+''
      });

      if (result.isLeft()) {
        const error = result.value;

        if (error.constructor === AlreadyExistError)
          return response.status(HttpStatus.BAD_REQUEST).json({
            message: "Já existe um Fiscal com este nome"
          })

        return response.status(HttpStatus.BAD_REQUEST).json({
          message: error.message
        })
      }

      return response.status(HttpStatus.OK).json({
        message: 'Fiscal atualizado com sucesso!',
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
