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

const complaintSchema = z.object({
  title: z
    .string({
      required_error: "Tens de informar o título do complainto",
    }),
  age: z
    .string({
      required_error: "Tens de informar a idade",
    }),
  category: z
    .string({
      required_error: "Tens de informar a categoria do complainto",
    }),
  categoryDescription: z
    .string({
      required_error: "Tens de informar a descrição da categoria",
    }),
  channel: z
    .string({
      required_error: "Tens de informar o canal",
    }),
  description: z
    .string({
      required_error: "Tens de informar a descrição do complainto",
    }),
  email: z
    .string({
      required_error: "Tens de informar o email",
    }).email({
      message: "Email inválido. Certifique-se de que o email está no formato correto.",
    }),
  firstName: z
    .string({
      required_error: "Tens de informar o primeiro nome",
    }),
  gender: z
    .string({
      required_error: "Tens de informar o gênero",
    }),
  lastName: z
    .string({
      required_error: "Tens de informar o último nome",
    }),
  occupation: z
    .string({
      required_error: "Tens de informar a ocupação",
    }),
  phone: z
    .string({
      required_error: "Tens de informar o telefone",
    }),
  receivedAt: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Data inválida. Certifique-se de que está no formato correto.",
    })
    .transform((val) => new Date(val)),
  referenceNumber: z
    .string({
      required_error: "Tens de informar o número de referência",
    }),
  responsibleOrganization: z
    .string({
      required_error: "Tens de informar a organização responsável",
    }),
  type: z
    .string({
      required_error: "Tens de informar o tipo de complainto",
    }),
  typeDescription: z
    .string({
      required_error: "Tens de informar a descrição do tipo",
    }),
  projectId: z
    .string({
      required_error: "Tens de informar o ID do projeto",
    }),
  duration: z
    .string({
      required_error: "Tens de informar a duração",
    }),
});

@Controller('complaints')
@Public()
export class AddComplaintsController {
  constructor(
    private createComplaintUseCase: AddComplaintUseCase
  ) { }

  @Post()
  @UseGuards(MyAuthGuard)
  async create(
    @Body() createComplaintDto,
    @Res() response: Response,
    @AuthenticatedUser() user: AuthPayload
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
        projectId,
        duration,
        title
      } = complaintSchema.parse(createComplaintDto);

      const result = await this.createComplaintUseCase.execute({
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
        projectId,
        duration,
        title,
        username: user.username
      })

      if (result.isLeft()) {
        const error = result.value;
        console.log("mais um dados do error: ", error)
        if (error.constructor === AlreadyExistError)
          return response.status(HttpStatus.BAD_REQUEST).json({
            message: "Já existe um complainto com este nome"
          })

        return response.status(HttpStatus.BAD_REQUEST).json({
          message: error.message,
        })
      }
      console.log("aqui vem: ", result.value)
      return response.status(HttpStatus.CREATED).json({
        message: "complainto criada com sucesso!",
        complaint: result.value
      })
    } catch (error) {
      console.log("dados do error: ", error)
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
