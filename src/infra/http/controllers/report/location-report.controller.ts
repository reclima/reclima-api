import { FourthReportComplaintUseCase } from '@/domain/project/application/use-cases/complaint/fourth-report-complaint.use-case';
import { Controller, Get } from '@nestjs/common';

@Controller('location-report')
export class LocationReportController {
  constructor(private readonly fourthReportComplaintUseCase: FourthReportComplaintUseCase) { }

  @Get()
  async getLocationReport() {
    return this.fourthReportComplaintUseCase.execute();
  }
}
