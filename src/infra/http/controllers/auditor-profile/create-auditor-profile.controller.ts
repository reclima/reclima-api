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
import { AddComplaintUseCase } from '@/domain/project/application/use-cases/complaint/create-complaint.use-case';
import { AuthPayload } from '@/infra/auth/jwt.strategy';
import { AuthenticatedUser } from '@/infra/auth/authenticated-user-decorator';
import { MyAuthGuard } from '@/infra/auth/auth.guard';
import { CreateAuditorProfileUseCase } from '@/domain/users/application/use-cases/auditor-profile/create-auditor-profile.use-case';

export const createProfileSchema = z.object({
  name: z.string().min(1),
  permissions: z.array(z.string()),  // IDs das permissões a serem associadas
});

@Controller('auditor-profiles')
@Public()
export class CreateAuditorProfileController {
  constructor(
    private createAuditorProfileUseCase: CreateAuditorProfileUseCase
  ) { }

  @Post()
  /* @UseGuards(MyAuthGuard) */
  async create(
    @Body() createAuditorProfileDto,
    @Res() response: Response,
    @AuthenticatedUser() _user: AuthPayload
  ) {
    try {
      const {
        name,
        permissions
      } = createProfileSchema.parse(createAuditorProfileDto);

      const result = await this.createAuditorProfileUseCase.execute({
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
        message: "perfíl criado com sucesso!",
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
