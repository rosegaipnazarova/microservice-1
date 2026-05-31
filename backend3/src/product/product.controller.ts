import { Controller, Get } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { ProductService } from './product.service';

@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @EventPattern('log_new_product')
  async handleProductLog(@Payload() data: { id: number; name: string; price: number }) {
    console.log('RabbitMQ dan yangi log keldi ->', data);
    
    return this.productService.createLog(data);
  }

  @Get('logs')
  findAll() {
    return this.productService.findAllLogs(); 
  }
}