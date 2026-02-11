import { NestFactory } from "@nestjs/core";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";

import { AppModule } from "./app.module";
import { EnvService } from "./environment/env.service";
import { ValidationPipe } from "@nestjs/common";

async function bootstrap() {
  try {
    const app = await NestFactory.create(AppModule);

    const envService = app.get(EnvService);
    const port = envService.get("PORT") || 3000;

    const config = new DocumentBuilder()
      .setTitle("Reclima API")
      .setDescription("Here is the Reclima API documentation, where you will find all data about it.")
      .setVersion(envService.get("APP_VERSION"))
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup("docs", app, document);
    console.log()
    app.useGlobalPipes(
      new ValidationPipe({
        transform: true
      })
    );

    await app.listen(port);
    console.log(`Application is running on: http://localhost:${port}`);
  } catch (error: any) {
    console.log("entrou aqui no erro")
    // Mimic panic output for unexpected errors like Rust
    console.error(error.message);
    process.exit(1);
  }
}
bootstrap();
