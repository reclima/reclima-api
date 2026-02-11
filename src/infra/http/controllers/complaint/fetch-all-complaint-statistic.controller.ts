import {
  Controller,
  HttpStatus,
  Res,
  Get,
  Query,
  UseGuards
} from '@nestjs/common';
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { FetchAllComplaintStatisticUseCase } from '@/domain/project/application/use-cases/complaint/fetch-all-complaints-statistic.use-case';
import { MyAuthGuard } from '@/infra/auth/auth.guard';
import { AuthenticatedUser } from '@/infra/auth/authenticated-user-decorator';
import { AuthPayload } from '@/infra/auth/jwt.strategy';

@Controller('complaints-all-statistics')
@Public()
export class FetchAllComplaintStatisticController {
  constructor(private FetchAllComplaintStatisticUseCase: FetchAllComplaintStatisticUseCase) { }

  @Get()
  @UseGuards(MyAuthGuard)
  async findOne(
    @Res() response: Response,
    @AuthenticatedUser() user: AuthPayload
  ) {
    try {
      const result = await this.FetchAllComplaintStatisticUseCase.execute({username: user.username});
 
      if (result.isLeft()) {
        return response.status(HttpStatus.NOT_FOUND).json({
          message: 'Complainto não encontrada.',
        });
      }

      return response.status(HttpStatus.OK).json(result.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }
}