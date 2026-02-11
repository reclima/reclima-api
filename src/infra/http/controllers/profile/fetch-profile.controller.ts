import {
  BadRequestException,
  Controller,
  Get,
  UseGuards,
} from "@nestjs/common";

import { ApiTags } from "@nestjs/swagger";

import { AuthPayload } from "@/infra/auth/jwt.strategy";
import { AuthenticatedUser } from "@/infra/auth/authenticated-user-decorator";
import { AuthPresenter } from "../../presenters/auth-presenter";
import { FetchProfileUseCase } from "@/domain/users/application/use-cases/user/fetch-profile";
import { MyAuthGuard } from "@/infra/auth/auth.guard";
import { Public } from "@/infra/auth/public";

@ApiTags("User")
@Controller("/profile")
@Public()
export class FetchProfileController {
  constructor(
    private fetchProfile: FetchProfileUseCase
  ) { }
 
  @Get()
  @UseGuards(MyAuthGuard)
  async handle(
    @AuthenticatedUser() user: AuthPayload
  ) {
    const result = await this.fetchProfile.execute({
      username: user.username,
      auditorId: ''
    });

    if (result.isLeft()) {
      throw new BadRequestException("Perfil não encontrado");
    }

    return {
      auditor: result.value?.auditor
    };
  }

}