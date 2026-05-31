// src/product/product.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productLogRepository: Repository<Product>,
  ) {}

  async createLog(data: { id: number; name: string; price: number }) {
    const log = this.productLogRepository.create({
      postgresId: data.id,
      name: data.name,
      price: data.price,
    });
    return this.productLogRepository.save(log);
  }

  async findAllLogs() {
    return this.productLogRepository.find();
  }
}