import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config'; // 1. BU YERGA IMPORT QO'SHILDI
import { ProductModule } from './product/product.module';

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: '.env', isGlobal: true }),

    TypeOrmModule.forRoot({
      type: "postgres",
      host: process.env.DB_HOST || "localhost",
      username: process.env.DB_USERNAME || "postgres",
      port: parseInt(process.env.DB_PORT as string, 10) || 5432, 
      password: process.env.DB_PASSWORD || "1002",
      database: process.env.DB_NAME || "microservice_backend3",
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    ProductModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}