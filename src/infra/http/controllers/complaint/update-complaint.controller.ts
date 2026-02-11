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
import { UpdateComplaintUseCase } from '@/domain/project/application/use-cases/complaint/update-complaint.use-case';

const complaintSchema = z.object({
  title: z
    .string({
      required_error: "Tens de informar o título do complainto",
    }),
  age: z
    .string({
      required_error: "Tens de informar a idade do complainto",
    }),
  category: z
    .string({
      required_error: "Tens de informar a categoria do complainto",
    }),
  categoryDescription: z
    .string({
      required_error: "Tens de informar a descrição da categoria do complainto",
    }),
  channel: z
    .string({
      required_error: "Tens de informar o canal do complainto",
    }),
  description: z
    .string({
      required_error: "Tens de informar a descrição do complainto",
    }),
  email: z
    .string({
      required_error: "Tens de informar o email do complainto",
    }),
  firstName: z
    .string({
      required_error: "Tens de informar o primeiro nome do complainto",
    }),
  gender: z
    .string({
      required_error: "Tens de informar o gênero do complainto",
    }),
  lastName: z
    .string({
      required_error: "Tens de informar o último nome do complainto",
    }),
  occupation: z
    .string({
      required_error: "Tens de informar a ocupação do complainto",
    }),
  phone: z
    .string({
      required_error: "Tens de informar o telefone do complainto",
    }),
  receivedAt: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Data inválida. Certifique-se de que está no formato correto.",
    })
    .transform((val) => new Date(val)),
  referenceNumber: z
    .string({
      required_error: "Tens de informar o número de referência do complainto",
    }),
  responsibleOrganization: z
    .string({
      required_error: "Tens de informar a organização responsável pelo complainto",
    }),
  type: z
    .string({
      required_error: "Tens de informar o tipo do complainto",
    }),
  typeDescription: z
    .string({
      required_error: "Tens de informar a descrição do tipo do complainto",
    }),
  duration: z
    .string({
      required_error: "Tens de informar a duração do complainto",
    }),
});


@Controller('complaints')
@Public()
export class UpdateComplaintsController {
  constructor(private updateComplaintUseCase: UpdateComplaintUseCase) { }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateComplaintDto,
    @Res() response: Response,
  ) {
    try {
      const {
        age,
        category,
        categoryDescription,
        channel,
        description,
        email,
        firstName,
        gender,
        lastName,
        occupation,
        phone,
        receivedAt,
        referenceNumber,
        responsibleOrganization,
        type,
        typeDescription,
        duration,
        title
      } = complaintSchema.parse(updateComplaintDto);

      const result = await this.updateComplaintUseCase.execute({
        id,
        age,
        category,
        categoryDescription,
        channel,
        description,
        email,
        firstName,
        gender,
        lastName,
        occupation,
        phone,
        receivedAt,
        referenceNumber,
        responsibleOrganization,
        type,
        typeDescription,
        duration,
        title
      });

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
