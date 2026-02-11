import {
  Controller,
  HttpStatus,
  Param,
  Put,
  Res,
} from "@nestjs/common";

import { ApiTags } from "@nestjs/swagger";
import { z } from "zod";
import { AlreadyExistError } from "@/core/errors/errors/already-exist-error";
import { Response } from "express";
import { ResetUserPasswordUseCase } from "@/domain/users/application/use-cases/user/reset-password.use-case";
import { Public } from "@/infra/auth/public";

@ApiTags("Users")
@Controller("/users")
@Public()
export class ResetUserPasswordController {
  constructor(
    private resetUserPasswordUseCase: ResetUserPasswordUseCase
  ) { }

  @Put(":id/reset-password")
  async resetPassword(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const result = await this.resetUserPasswordUseCase.execute({
        id,
      })

      if (result.isLeft()) {
        const error = result.value;

        if (error.constructor === AlreadyExistError)
          return response.status(HttpStatus.BAD_REQUEST).json({
            message: "Já existe um auditoro com este nome"
          })

        return response.status(HttpStatus.BAD_REQUEST).json({
          message: error.message
        })
      }

      return response.status(HttpStatus.CREATED).json({
        message: "Palavra passe atualizada com sucesso!"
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