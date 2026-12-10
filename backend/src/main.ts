import { NestFactory } from '@nestjs/core';
import { LoggerService, ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { DevLogger } from './logger/dev.logger';
import { JsonLogger } from './logger/json.logger';
import { TSKVLogger } from './logger/tskv.logger';
import 'dotenv/config';

function getLogger(): LoggerService {
  switch (process.env.LOGGER_FORMAT) {
    case 'json':
      return new JsonLogger();
    case 'tskv':
      return new TSKVLogger();
    case 'dev':
    default:
      return new DevLogger();
  }
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  app.useLogger(getLogger());
  app.setGlobalPrefix('api/afisha');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  app.enableCors();
  await app.listen(3000);
}

bootstrap();
