import type { Request, Response } from "express"
import { AppDataSource } from "../config/data-source"
import { Product } from "../entities/Product"
import { Category } from "../entities/Category"
import { createProductSchema, updateProductSchema, productQuerySchema } from "../validation/product.validation"
import type { Express } from "express"

export class ProductController {
  private productRepository = AppDataSource.getRepository(Product)
  private categoryRepository = AppDataSource.getRepository(Category)

  createProduct = async (req: Request, res: Response) => {
    try {
      const { error, value } = createProductSchema.validate(req.body)
      if (error) {
        return res.status(400).json({
          message: "Validation error",
          errors: error.details.map((detail) => detail.message),
        })
      }

      const { name, description, price, stockQuantity, categoryId, tags, sku, brand, specifications } = value

      // Check if category exists
      const category = await this.categoryRepository.findOne({ where: { id: categoryId, isActive: true } })
      if (!category) {
        return res.status(404).json({ message: "Category not found" })
      }

      // Check if SKU already exists (if provided)
      if (sku) {
        const existingProduct = await this.productRepository.findOne({ where: { sku } })
        if (existingProduct) {
          return res.status(409).json({ message: "Product with this SKU already exists" })
        }
      }

      const product = this.productRepository.create({
        name,
        description,
        price,
        stockQuantity,
        categoryId,
        tags: tags || [],
        sku,
        brand,
        specifications,
        images: [], // Will be updated when images are uploaded
      })

      await this.productRepository.save(product)

      // Fetch the product with category relation
      const savedProduct = await this.productRepository.findOne({
        where: { id: product.id },
        relations: ["category"],
      })

      res.status(201).json({
        message: "Product created successfully",
        product: savedProduct,
      })
    } catch (error) {
      console.error("Create product error:", error)
      res.status(500).json({ message: "Internal server error" })
    }
  }

  getProducts = async (req: Request, res: Response) => {
    try {
      const { error, value } = productQuerySchema.validate(req.query)
      if (error) {
        return res.status(400).json({
          message: "Validation error",
          errors: error.details.map((detail) => detail.message),
        })
      }

      const { page, limit, search, category, minPrice, maxPrice, inStock, tags, sortBy, sortOrder } = value

      const queryBuilder = this.productRepository
        .createQueryBuilder("product")
        .leftJoinAndSelect("product.category", "category")
        .where("product.isActive = :isActive", { isActive: true })

      // Search by name, description, or tags
      if (search) {
        queryBuilder.andWhere(
          "(product.name LIKE :search OR product.description LIKE :search OR product.tags LIKE :search)",
          { search: `%${search}%` },
        )
      }

      // Filter by category
      if (category) {
        queryBuilder.andWhere("product.categoryId = :categoryId", { categoryId: category })
      }

      // Filter by price range
      if (minPrice !== undefined) {
        queryBuilder.andWhere("product.price >= :minPrice", { minPrice })
      }
      if (maxPrice !== undefined) {
        queryBuilder.andWhere("product.price <= :maxPrice", { maxPrice })
      }

      // Filter by stock availability
      if (inStock !== undefined) {
        if (inStock) {
          queryBuilder.andWhere("product.stockQuantity > 0")
        } else {
          queryBuilder.andWhere("product.stockQuantity = 0")
        }
      }

      // Filter by tags
      if (tags) {
        const tagArray = tags.split(",").map((tag: string) => tag.trim())
        const tagConditions = tagArray.map((_: string, index: number) => `product.tags LIKE :tag${index}`).join(" OR ")
        queryBuilder.andWhere(`(${tagConditions})`)
        tagArray.forEach((tag: string, index: number) => {
          queryBuilder.setParameter(`tag${index}`, `%${tag}%`)
        })
      }

      // Sorting
      queryBuilder.orderBy(`product.${sortBy}`, sortOrder as "ASC" | "DESC")

      // Pagination
      const skip = (page - 1) * limit
      queryBuilder.skip(skip).take(limit)

      const [products, total] = await queryBuilder.getManyAndCount()

      const totalPages = Math.ceil(total / limit)

      res.json({
        message: "Products retrieved successfully",
        products,
        pagination: {
          currentPage: page,
          totalPages,
          totalItems: total,
          itemsPerPage: limit,
          hasNextPage: page < totalPages,
          hasPreviousPage: page > 1,
        },
      })
    } catch (error) {
      console.error("Get products error:", error)
      res.status(500).json({ message: "Internal server error" })
    }
  }

  getProductById = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const product = await this.productRepository.findOne({
        where: { id: Number.parseInt(id), isActive: true },
        relations: ["category"],
      })

      if (!product) {
        return res.status(404).json({ message: "Product not found" })
      }

      res.json({
        message: "Product retrieved successfully",
        product,
      })
    } catch (error) {
      console.error("Get product error:", error)
      res.status(500).json({ message: "Internal server error" })
    }
  }

  updateProduct = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const { error, value } = updateProductSchema.validate(req.body)
      if (error) {
        return res.status(400).json({
          message: "Validation error",
          errors: error.details.map((detail) => detail.message),
        })
      }

      const product = await this.productRepository.findOne({ where: { id: Number.parseInt(id) } })
      if (!product) {
        return res.status(404).json({ message: "Product not found" })
      }

      // Check if category exists (if categoryId is being updated)
      if (value.categoryId) {
        const category = await this.categoryRepository.findOne({ where: { id: value.categoryId, isActive: true } })
        if (!category) {
          return res.status(404).json({ message: "Category not found" })
        }
      }

      // Check if SKU already exists (if SKU is being updated)
      if (value.sku && value.sku !== product.sku) {
        const existingProduct = await this.productRepository.findOne({ where: { sku: value.sku } })
        if (existingProduct) {
          return res.status(409).json({ message: "Product with this SKU already exists" })
        }
      }

      await this.productRepository.update(Number.parseInt(id), value)
      const updatedProduct = await this.productRepository.findOne({
        where: { id: Number.parseInt(id) },
        relations: ["category"],
      })

      res.json({
        message: "Product updated successfully",
        product: updatedProduct,
      })
    } catch (error) {
      console.error("Update product error:", error)
      res.status(500).json({ message: "Internal server error" })
    }
  }

  deleteProduct = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const product = await this.productRepository.findOne({ where: { id: Number.parseInt(id) } })

      if (!product) {
        return res.status(404).json({ message: "Product not found" })
      }

      // Soft delete by setting isActive to false
      await this.productRepository.update(Number.parseInt(id), { isActive: false })

      res.json({ message: "Product deleted successfully" })
    } catch (error) {
      console.error("Delete product error:", error)
      res.status(500).json({ message: "Internal server error" })
    }
  }

  updateProductImages = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const product = await this.productRepository.findOne({ where: { id: Number.parseInt(id) } })

      if (!product) {
        return res.status(404).json({ message: "Product not found" })
      }

      // Get uploaded file paths from multer
      const files = req.files as Express.Multer.File[]
      if (!files || files.length === 0) {
        return res.status(400).json({ message: "No images uploaded" })
      }

      const imagePaths = files.map((file) => `/uploads/${file.filename}`)

      // Update product images
      await this.productRepository.update(Number.parseInt(id), { images: imagePaths })

      const updatedProduct = await this.productRepository.findOne({
        where: { id: Number.parseInt(id) },
        relations: ["category"],
      })

      res.json({
        message: "Product images updated successfully",
        product: updatedProduct,
      })
    } catch (error) {
      console.error("Update product images error:", error)
      res.status(500).json({ message: "Internal server error" })
    }
  }
}
