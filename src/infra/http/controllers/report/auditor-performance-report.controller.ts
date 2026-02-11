import { SecondReportComplaintUseCase } from '@/domain/project/application/use-cases/complaint/second-report-complaint.use-case';
import { Controller, Get } from '@nestjs/common';

@Controller('auditor-performance')
export class AuditorPerformanceReportController {
  constructor(private readonly secondReportComplaintUseCase: SecondReportComplaintUseCase) { }

  @Get()
  async getAuditorPerformance() {
    return this.secondReportComplaintUseCase.execute();
  }
}
