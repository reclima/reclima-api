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
import { UpdateAuditorUseCase } from '@/domain/project/application/use-cases/auditor/update-auditor.use-case';

const auditorSchema = z.object({
  email: z
    .string({
      required_error: "Tens de informar o email do auditor",
    })
    .email("O email fornecido não é válido"),
  firstName: z
    .string({
      required_error: "Tens de informar o primeiro nome do auditor",
    }),
  lastName: z
    .string({
      required_error: "Tens de informar o último nome do auditor",
    }),
  position: z
    .string({
      required_error: "Tens de informar a posição do auditor",
    }),
  listProjectsId: z.any({
    required_error: "Tens de informar os IDs dos projetos do auditor",
  }),
  phone: z
    .string({
      required_error: "Tens de informar o número de telefone do auditor",
    }),
});


@Controller('auditors')
@Public()
export class UpdateAuditorsController {
  constructor(private updateAuditorUseCase: UpdateAuditorUseCase) { }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateAuditorDto,
    @Res() response: Response,
  ) {
    try {
      const {
        email,
        firstName,
        lastName,
        phone,
        position,
        listProjectsId
      } = auditorSchema.parse(updateAuditorDto);

      const result = await this.updateAuditorUseCase.execute({
        id,
        email,
        firstName,
        lastName,
        phone,
        position,
        listProjectsId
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
