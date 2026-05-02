import * as dotenv from 'dotenv';
dotenv.config();

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

import { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  
  app.set('trust proxy', 1);

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    forbidNonWhitelisted: true,
  }));

  const port = process.env.PORT || 3002;
  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';

  app.enableCors({
    origin: [
      /https?:\/\/moltrottinette\.com$/,
      /https?:\/\/www\.moltrottinette\.com$/,
      /https?:\/\/admin\.moltrottinette\.com$/,
      /https?:\/\/api\.moltrottinette\.com$/,
      /http:\/\/localhost(:\d+)?$/,
      /http:\/\/127\.0\.0\.1(:\d+)?$/,
    ],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
    allowedHeaders: '*',
    preflightContinue: false,
    optionsSuccessStatus: 204,
  });
  await app.listen(port);
  console.log(`Backend running on http://localhost:${port}`);
}
bootstrap();
