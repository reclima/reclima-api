import {
  Controller,
  HttpStatus,
  Res,
  Get,
  Param,
  Delete
} from '@nestjs/common';
import { Response } from "express";
import { Public } from '@/infra/auth/public';
import { DeleteProjectUseCase } from '@/domain/project/application/use-cases/projects/delete-project.use-case';

@Controller('projects')
@Public()
export class DeleteProjectController {
  constructor(private deleteProjectUseCase: DeleteProjectUseCase) { }

  @Delete(':id')
  async findOne(
    @Param('id') id: string,
    @Res() response: Response,
  ) {
    try {
      const project = await this.deleteProjectUseCase.execute({ id });

      if (project.isLeft()) {
        return response.status(HttpStatus.NOT_FOUND).json({
          message: 'Projecto não encontrada.',
        });
      }

      return response.status(HttpStatus.OK).json(project.value);
    } catch (error) {
      return response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: 'Server error. Please try again later.',
        error: 'Server error',
      });
    }
  }
}