import { ThirdReportComplaintUseCase } from '@/domain/project/application/use-cases/complaint/third-report-complaint.use-case';
import { Controller, Get } from '@nestjs/common';

@Controller('user-satisfaction')
export class UserSatisfactionReportController {
  constructor(private readonly thirdReportComplaintUseCase: ThirdReportComplaintUseCase) { }

  @Get()
  async getUserSatisfactionReport() {
    return this.thirdReportComplaintUseCase.execute();
  }
}
