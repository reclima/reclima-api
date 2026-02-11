import { SMSSender } from "@/domain/users/application/sms/sms-sender";
import { Injectable } from "@nestjs/common";
import axios from 'axios';

@Injectable()
export class QueroSMSSender implements
  SMSSender {
  async send({ body, to }: { to: string; body: unknown; }): Promise<void> {
    const url = "https://api.querosms.com/api/v1/sms/send"
    try {
      const response = await axios.post(url, {
        to: to,
        message: body
      }, {
        headers: {
          Authorization: 'AccessKey UyP7eEz62rpnvhb87HmrZzZDgKn0XB3Kq8Z6',
          "Content-Type": "application/json",
          "X-QueroSMS-API-Key": "qsms_be4ed92ac786f16dcb8d4b211369c2a66a8ab1daaa15f42ee3d4087c9a73d4c1"
        }
      })
      console.log(response)
    } catch (error: any) {
      console.error("Full Error:", {
        message: error.message,
      });
    }
  }

}
