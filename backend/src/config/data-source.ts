import { DataSource } from "typeorm"
import { User } from "../entities/User"
import { Category } from "../entities/Category"
import { Product } from "../entities/Product"

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST,
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306,
  username: process.env.DB_USERNAME ,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: process.env.NODE_ENV === "development",
  logging: process.env.NODE_ENV === "development",
  entities: [User, Category, Product],
  migrations: ["src/migrations/*.ts"],
  subscribers: ["src/subscribers/*.ts"],
})
