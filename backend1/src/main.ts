import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.connectMicroservice({
    transport: Transport.TCP,
    options: {
      host: '127.0.0.1',
      port: 8888,
    },
  });

  await app.startAllMicroservices();

  const PORT = 3001;
  await app.listen(PORT);
  console.log(`Backend1 HTTP servisi ${PORT} portida va TCP Mikroservisi 8888 portida ishlamoqda...`);
}
bootstrap();