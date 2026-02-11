import {
  UpdateComplaintAttachmentUseCase
} from '@/domain/project/application/use-cases/complaint/update-complaint-attachment.use-case';
import { Public } from '@/infra/auth/public';
import {
  Controller,
  UseInterceptors,
  UploadedFile,
  Param,
  Put
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FileInterceptor } from '@nestjs/platform-express';
import { randomUUID } from 'crypto';
import { diskStorage } from 'multer';

import * as path from 'path';

@Controller('complaints')
@Public()
export class UploadComplaintController {
  constructor(
    private configService: ConfigService,
    private updateComplaintAttachmentUseCase: UpdateComplaintAttachmentUseCase
  ) { }

  @Put(":id/upload")
  @UseInterceptors(FileInterceptor('file', {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, callback) => {
        const fileName = `${randomUUID()}${path.extname(file.originalname)}`;
        callback(null, fileName);
      },
    }),
  }))
  async uploadFile(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File
  ) {
    let url = this.configService.get<string>('APP_URL') + file.path;
    await this.updateComplaintAttachmentUseCase.execute({ id, attachment: url })

    return {
      message: 'Arquivo enviado com sucesso!',
      filename: file.filename,
    };
  }
}
