import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './schemas/product.schema';

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Product.name) private readonly productModel: Model<ProductDocument>,
  ) {}

  async createFromPostgres(data: { id: number; name: string; price: number }) {
    const newProduct = new this.productModel({
      name: data.name,
      price: data.price,
      postgresId: data.id, 
    });
    
    const saved = await newProduct.save();
    console.log('💾 MongoDB ga muvaffaqiyatli saqlandi:', saved);
    return saved;
  }

  async findAll() {
    return this.productModel.find().exec();
  }
}