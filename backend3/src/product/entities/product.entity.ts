// src/product/entities/product.entity.ts
import { Column, Entity, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('product_logs')
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  postgresId!: number; 

  @Column()
  name!: string;

  @Column()
  price!: number;

  @CreateDateColumn()
  createdAt!: Date; 
}