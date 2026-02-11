import {
  Controller,
  Get,
} from '@nestjs/common';

import { Public } from '@/infra/auth/public';
import { FifthReportComplaintUseCase } from '@/domain/project/application/use-cases/complaint/fifth-report-complaint.use-case';

@Controller('project-report')
@Public()
export class ProjectReportController {
  constructor(private fifthReportComplaintUseCase: FifthReportComplaintUseCase) { }

  @Get()
  async getProjectReport() {
    return this.fifthReportComplaintUseCase.execute();
  }
}
