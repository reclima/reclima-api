import {
  Controller,
  Post,
  Body,
  HttpStatus,
  Res,
  UseGuards
} from '@nestjs/common';
import { z } from "zod";
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { AlreadyExistError } from '@/core/errors/errors/already-exist-error';
import { AuthPayload } from '@/infra/auth/jwt.strategy';
import { AuthenticatedUser } from '@/infra/auth/authenticated-user-decorator';
import { MyAuthGuard } from '@/infra/auth/auth.guard';
import { CreatePermissionUseCase } from '@/domain/users/application/use-cases/permission/create-permission.use-case';

export const createPermissionSchema = z.object({
  action: z.string().min(1),
  description: z.string().optional(),
});

export type CreatePermissionDto = z.infer<typeof createPermissionSchema>;

@Controller('permissions')
@Public()
export class CreatePermissionController {
  constructor(
    private createPermissionUseCase: CreatePermissionUseCase
  ) { }

  @Post()
  /* @UseGuards(MyAuthGuard) */
  async create(
    @Body() createPermissionDto,
    @Res() response: Response,
    @AuthenticatedUser() _user: AuthPayload
  ) {

    try {
      const {
        action,
        description
      } = createPermissionSchema.parse(createPermissionDto);

      const result = await this.createPermissionUseCase.execute({
        action,
        description: description!
      })

      if (result.isLeft()) {
        const error = result.value;

        if (error.constructor === AlreadyExistError)
          return response.status(HttpStatus.BAD_REQUEST).json({
            message: "Já existe um complainto com este nome"
          })

        return response.status(HttpStatus.BAD_REQUEST).json({
          message: error.message,
        })
      }

      return response.status(HttpStatus.CREATED).json({
        message: "permissão criada com sucesso!",
        complaint: result.value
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
