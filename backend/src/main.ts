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

  app.use((req, res, next) => {
    const origin = req.get('origin');
    const allowedOrigins = [
      'https://moltrottinette.com',
      'https://www.moltrottinette.com',
      'https://admin.moltrottinette.com',
      'https://api.moltrottinette.com',
    ];

    if (origin && (allowedOrigins.includes(origin) || origin.includes('moltrottinette.com'))) {
      res.header('Access-Control-Allow-Origin', origin);
      res.header('Access-Control-Allow-Credentials', 'true');
    }

    res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');

    if (req.method === 'OPTIONS') {
      return res.status(204).send();
    }
    next();
  });

  await app.listen(port);
  console.log(`Backend running on port ${port}`);
}
bootstrap();
