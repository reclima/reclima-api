import { SMSSender } from "@/domain/users/application/sms/sms-sender";
import { Module } from "@nestjs/common";
import { QueroSMSSender } from "./querosms-sms-sender";

@Module({
  providers: [
    {
      provide: SMSSender,
      useClass: QueroSMSSender
    },
  ],
  exports: [
    SMSSender,
  ]
})
export class SMSModule { }