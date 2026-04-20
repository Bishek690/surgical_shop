import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm"
import { Category } from "./Category"

@Entity("products")
export class Product {
  @PrimaryGeneratedColumn()
  id: number

  @Column()
  name: string

  @Column("text")
  description: string

  @Column("decimal", { precision: 10, scale: 2 })
  price: number

  @Column({ default: 0 })
  stockQuantity: number

  @Column("simple-array", { nullable: true })
  images: string[]

  @Column("simple-array", { nullable: true })
  tags: string[]

  @Column({ default: true })
  isActive: boolean

  @Column({ nullable: true })
  sku: string

  @Column({ nullable: true })
  brand: string

  @Column("text", { nullable: true })
  specifications: string

  @ManyToOne(
    () => Category,
    (category) => category.products,
  )
  @JoinColumn({ name: "categoryId" })
  category: Category

  @Column()
  categoryId: number

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
