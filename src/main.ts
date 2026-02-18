import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

import { AppModule } from './app.module';
import { envs } from './config';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.TCP,
      options: {
        port: envs.port,
      },
    },
  );

  const logger = app.select(AppModule).get(Logger);

  await app.listen();

  logger.log(`Products microservice is listening... on port ${envs.port}`);
}
bootstrap().catch((err) => {
  console.error('Error starting the microservice:', err);
  process.exit(1);
});
