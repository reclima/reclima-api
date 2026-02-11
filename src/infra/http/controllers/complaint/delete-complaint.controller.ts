import {
  Controller,
  HttpStatus,
  Res,
  Param,
  Delete
} from '@nestjs/common';
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { DeleteComplaintUseCase } from '@/domain/project/application/use-cases/complaint/delete-complaint.use-case';

@Controller('complaints')
@Public()
export class DeleteComplaintController {
  constructor(private deleteComplaintUseCase: DeleteComplaintUseCase) { }

  @Delete(':id')
  async findOne(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const complaint = await this.deleteComplaintUseCase.execute({ id });

      if (complaint.isLeft()) {
        return response.status(HttpStatus.NOT_FOUND).json({
          message: 'Reclamação não encontrada.',
        });
      }

      return response.status(HttpStatus.OK).json(complaint.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }
}