import {
  Controller,
  HttpStatus,
  Res,
  Param,
  Delete
} from '@nestjs/common';
import { Response } from "express";
import { DeleteCommuneUseCase } from '@/domain/location/application/use-cases/commune/delete-commune.use-case';
import { Public } from '@/infra/auth/public';

@Controller('communes')
@Public()
export class DeleteCommuneController {
  constructor(private deleteCommuneUseCase: DeleteCommuneUseCase) { }

  @Delete(':id')
  async findOne(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const commune = await this.deleteCommuneUseCase.execute({ id });

      if (commune.isLeft()) {
        return response.status(HttpStatus.NOT_FOUND).json({
          message: 'Comuna não encontrada.',
        });
      }

      return response.status(HttpStatus.OK).json(commune.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }
}