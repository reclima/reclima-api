import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { envSchema } from "./environment/env";
import { EnvModule } from "./environment/env.module";
import { HttpModule } from "./http/http.module";
import { AuthModule } from "./auth/auth.module";
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { SMSModule } from "./sms/sms.module";
import { EmailModule } from "./email/email.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      validate: env => envSchema.parse(env),
      isGlobal: true
    }),
    AuthModule,
    EnvModule,
    HttpModule,
    SMSModule,
    EmailModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', '..', '..', 'uploads'),
      serveRoot: '/uploads',
    }),
  ],
})
export class AppModule {}
