import { AlreadyExistError } from "@/core/errors/errors/already-exist-error";
import { SetupFirstTimePasswordUseCase } from "@/domain/users/application/use-cases/user/setup-first-time-password.use-case";
import { UpdateUserPasswordUseCase } from "@/domain/users/application/use-cases/user/update-user-password";

import { Public } from "@/infra/auth/public";
import {
  Body,
  Controller,
  HttpStatus,
  Param,
  Put,
  Res,
  UseGuards,
} from "@nestjs/common";

import { ApiTags } from "@nestjs/swagger";
import { Response } from "express";
import { z } from "zod";

const UpdateUserPasswordBodySchema = z.object({
  current_password: z.string({
    invalid_type_error: "Tens de informar a palavra-passe",
    required_error: "Tens de informar a palavra-passe",
  }),
  new_password: z.string({
    invalid_type_error: "Tens de informar a palavra-passe",
    required_error: "Tens de informar a palavra-passe",
  }),
});

@ApiTags("Users")
@Controller("/users")
@Public()
export class UpdatePasswordController {
  constructor(
    private updatePassword: UpdateUserPasswordUseCase
  ) { }

  @Put(":id/password")
  async create(
    @Param('id') id: string,
    @Res() response: Response,
    @Body() body
  ) {
    try {
      const {
        new_password,
        current_password
      } = UpdateUserPasswordBodySchema.parse(body);

      const result = await this.updatePassword.execute({
        userId: id,
        currentPassword: current_password,
        newPassword: new_password
      })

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

      return response.status(HttpStatus.CREATED).json(result.value)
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