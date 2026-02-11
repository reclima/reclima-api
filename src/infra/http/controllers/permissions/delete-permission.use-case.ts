import {
  Controller,
  Body,
  HttpStatus,
  Res,
  Param,
  Delete
} from '@nestjs/common';
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { DeletePermissionUseCase } from '@/domain/users/application/use-cases/permission/delete-permission.use-case';

@Controller('permissions')
@Public()
export class DeletePermissionController {
  constructor(private deletePermissionUseCase: DeletePermissionUseCase) { }

  @Delete(':id')
  async findOne(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const auditor = await this.deletePermissionUseCase.execute({ id });

      if (auditor.isLeft()) {
        return response.status(HttpStatus.NOT_FOUND).json({
          message: 'Auditoro não encontrada.',
        });
      }

      return response.status(HttpStatus.OK).json(auditor.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }
}