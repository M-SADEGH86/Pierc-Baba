import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './modules/app/app.module';
import * as cookieParser from 'cookie-parser';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerConfig } from './configs/swagger.config';

const bootstrap = async (): Promise<void> => {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  const { PORT: port, COOKIE_SECRET } = process.env;
  app.use(cookieParser(COOKIE_SECRET));
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
    }),
  );
  SwaggerConfig(app);
  app.listen(port, () => {
    console.log(`Swagger => http://localhost:${port}/api`);
  });
};
bootstrap();
