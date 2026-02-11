import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Res,
} from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";

import { z } from "zod";

import { Public } from "@/infra/auth/public";

import { AuthenticateUserUseCase } from "@/domain/users/application/use-cases/user/authenticate-user";
import { AlreadyExistError } from "@/core/errors/errors/already-exist-error";
import { Response } from "express";
import { ForgotPasswordDto } from "./dto/forgot-password.dto";
import { ForgotPasswordUseCase } from "@/domain/users/application/use-cases/user/forgot-password.use-case";
import { ResetPasswordDto } from "./dto/reset-password.dto";
import { ResetPasswordUseCase } from "@/domain/users/application/use-cases/user/reset-new-password.use-case";
import { ResetTokenService } from "@/domain/users/application/use-cases/user/reset-token-service";

const authenticateBodyBodySchema = z.object({
  username: z
    .string({ required_error: "Informe o username" }),
  password: z.string({
    required_error: "Informe a palavra-passe",
    invalid_type_error: "Informe a palavra-passe",
  }),
});

type AuthenticateBodySchema = z.infer<typeof authenticateBodyBodySchema>;

@ApiTags("Sessions")
@Controller("/sessions")
@Public()
export class AuthenticatedController {
  constructor(
    private forgotPasswordUseCase: ForgotPasswordUseCase,
    private resetPasswordUseCase: ResetPasswordUseCase,
    private resetTokenService: ResetTokenService,
    private authenticateUser: AuthenticateUserUseCase) { }

  @Post()
  async create(
    @Body() createCommuneDto: AuthenticateBodySchema,
    @Res() response: Response
  ) {
    try {
      const {
        password,
        username
      } = authenticateBodyBodySchema.parse(createCommuneDto);

      const result = await this.authenticateUser.execute({
        username,
        password
      })
      console.log("dados do result: ", result, username, password)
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

  @Public()
  @Post('forgot-password')
  @HttpCode(200)
  async forgotPassword(
    @Body() dto: ForgotPasswordDto,
    @Res() res: Response
  ) {
    try {
      await this.forgotPasswordUseCase.execute(dto.email);

      // Sempre retornamos sucesso, mesmo se o email não existir
      return res.status(200).json({
        statusCode: 200,
        // Sugestão de mensagem para reset de senha:
        // "Se este e-mail estiver cadastrado, você receberá instruções para redefinir sua senha."
        message: "Se este e-mail estiver cadastrado, você receberá instruções para redefinir sua senha.",
      });
    } catch (error) {
      // Log do erro, mas retornamos mensagem genérica
      return res.status(200).json({
        statusCode: 200,
        // Sugestão de mensagem para reset de senha:
        // "Se este e-mail estiver cadastrado, você receberá instruções para redefinir sua senha."
        message: "Se este e-mail estiver cadastrado, você receberá instruções para redefinir sua senha.",
      });
    }
  }

  @Public()
  @Post('reset-password')
  @HttpCode(200)
  async resetPassword(
    @Body() dto: ResetPasswordDto,
    @Res() res: Response
  ) {
    try {
      await this.resetPasswordUseCase.execute(dto.token, dto.newPassword);

      return res.status(200).json({
        statusCode: 200,
        message: "Senha redefinida com sucesso. Agora você pode acessar sua conta com a nova senha.",
      });
    } catch (error: any) {
      return res.status(400).json({
        statusCode: 400,
        message: error?.message || "O link para redefinição de senha é inválido ou expirou. Solicite um novo.",
      });
    }
  }

  @Get('validate-reset-token/:token')
  @HttpCode(200)
  async validateResetToken(
    @Param('token') token: string,
    @Res() res: Response
  ) {
    try {
      // Validação simples do token
      const isTokenValid = await this.resetTokenService.validateToken(token);

      if (!isTokenValid) {
        return res.status(400).json({
          statusCode: 400,
          valid: false,
          message: "O link para redefinição de senha é inválido ou expirou. Solicite um novo.",
        });
      }

      return res.status(200).json({
        statusCode: 200,
        valid: true,
        message: "Token válido. Pode prosseguir com a redefinição de senha.",
      });
    } catch (error) {
      return res.status(400).json({
        statusCode: 400,
        valid: false,
        message: "O link para redefinição de senha é inválido ou expirou. Solicite um novo.",
      });
    }
  }
}

