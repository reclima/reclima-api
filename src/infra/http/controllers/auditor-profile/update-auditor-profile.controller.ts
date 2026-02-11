import {
  Controller,
  Post,
  Body,
  HttpStatus,
  Res,
  UseGuards,
  Put,
  Param
} from '@nestjs/common';
import { z } from "zod";
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { AlreadyExistError } from '@/core/errors/errors/already-exist-error';
import { AuthPayload } from '@/infra/auth/jwt.strategy';
import { AuthenticatedUser } from '@/infra/auth/authenticated-user-decorator';
import { MyAuthGuard } from '@/infra/auth/auth.guard';
import { UpdateAuditorProfileUseCase } from '@/domain/users/application/use-cases/auditor-profile/update-auditor-profile.use-case';

export const updateProfileSchema = z.object({
  name: z.string().min(1),
  permissions: z.array(z.string()),  // IDs das permissões a serem associadas
});

@Controller('auditor-profiles')
@Public()
export class UpdateAuditorProfileController {
  constructor(
    private updateAuditorProfileUseCase: UpdateAuditorProfileUseCase
  ) { }

  @Put(":id")
  @UseGuards(MyAuthGuard)
  async create(
    @Param('id') id: string,
    @Body() updateAuditorProfileDto,
    @Res() response: Response,
    @AuthenticatedUser() _user: AuthPayload
  ) {
    try {
      const {
        name,
        permissions
      } = updateProfileSchema.parse(updateAuditorProfileDto);

      const result = await this.updateAuditorProfileUseCase.execute({
        id,
        name,
        permissionIds: permissions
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
        message: "complainto criada com sucesso!",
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
