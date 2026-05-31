import { Controller, Get } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { ProductService } from './product.service';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @EventPattern('sync_product_to_mongo')
  async handleProductSync(@Payload() data: { id: number; name: string; price: number }) {
    console.log('📬 backend2 (Mongo): RabbitMQ dan yangi mahsulot keldi ->', data);
    
    return this.productService.createFromPostgres(data);
  }

  @Get()
  findAll() {
    return this.productService.findAll();
  }
}