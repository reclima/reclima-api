import { FirstReportComplaintUseCase } from '@/domain/project/application/use-cases/complaint/first-report-complaint.use-case';
import { Controller, Get } from '@nestjs/common';

@Controller('complaints-report')
export class ComplaintReportController {
  constructor(private readonly firstReportComplaintUseCase: FirstReportComplaintUseCase) {}

  @Get()
  async getComplaintReport() {
    return this.firstReportComplaintUseCase.execute();
  }
}