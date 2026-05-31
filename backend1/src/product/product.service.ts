import { Injectable, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientProxy } from '@nestjs/microservices';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,

    @Inject('MONGO_PRODUCT_SERVICE') private readonly mongoClient: ClientProxy,
    @Inject('LOG_PRODUCT_SERVICE') private readonly logClient: ClientProxy,
  ) {}

  async create(createProductDto: { name: string; price: number }) {
    const newProduct = this.productRepository.create(createProductDto);
    const savedProduct = await this.productRepository.save(newProduct);

    this.mongoClient.emit('sync_product_to_mongo', savedProduct);
    this.logClient.emit('log_new_product', savedProduct);

    return savedProduct;
  }

  async findAll() {
    return this.productRepository.find();
  }
}