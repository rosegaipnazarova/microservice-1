import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: ['amqp://localhost:5672'],
      queue: 'postgres_logs_queue', 
      queueOptions: {
        durable: true,
      },
    },
  });

  // 3. Ikkala tizimni ham barobar ishga tushirish
  await app.startAllMicroservices();
  
  // Loyihangiz nechanchi portda ishlayotgan bo'lsa o'shani yozing (masalan, 3003)
  await app.listen(process.env.PORT || 3003); 
  
  console.log('🚀 Backend3 Log servisi HTTP portda va RabbitMQ eshituvchisi yoqildi...');
}
bootstrap();