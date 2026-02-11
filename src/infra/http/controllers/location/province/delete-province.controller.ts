import {
  Controller,
  Body,
  HttpStatus,
  Res,
  Param,
  Delete
} from '@nestjs/common';
import { Response } from "express";
import { DeleteProvinceUseCase } from '@/domain/location/application/use-cases/province/delete-province.use-case';
import { Public } from '@/infra/auth/public';

@Controller('provinces')
@Public()
export class DeleteProvinceController {
  constructor(private deleteProvinceUseCase: DeleteProvinceUseCase) { }

  @Delete(':id')
  async findOne(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const province = await this.deleteProvinceUseCase.execute({ id });

      if (province.isLeft()) {
        return response.status(HttpStatus.NOT_FOUND).json({
          message: 'Provincia não encontrada.',
        });
      }

      return response.status(HttpStatus.OK).json(province.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }
}