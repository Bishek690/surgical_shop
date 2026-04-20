import type { Request, Response } from "express"
import { AppDataSource } from "../config/data-source"
import { Category } from "../entities/Category"
import { createCategorySchema, updateCategorySchema } from "../validation/product.validation"

export class CategoryController {
  private categoryRepository = AppDataSource.getRepository(Category)

  createCategory = async (req: Request, res: Response) => {
    try {
      const { error, value } = createCategorySchema.validate(req.body)
      if (error) {
        return res.status(400).json({
          message: "Validation error",
          errors: error.details.map((detail) => detail.message),
        })
      }

      const { name, description } = value

      // Check if category already exists
      const existingCategory = await this.categoryRepository.findOne({ where: { name } })
      if (existingCategory) {
        return res.status(409).json({ message: "Category with this name already exists" })
      }

      const category = this.categoryRepository.create({ name, description })
      await this.categoryRepository.save(category)

      res.status(201).json({
        message: "Category created successfully",
        category,
      })
    } catch (error) {
      console.error("Create category error:", error)
      res.status(500).json({ message: "Internal server error" })
    }
  }

  getCategories = async (req: Request, res: Response) => {
    try {
      const categories = await this.categoryRepository.find({
        where: { isActive: true },
        relations: ["products"],
        order: { name: "ASC" },
      })

      res.json({
        message: "Categories retrieved successfully",
        categories: categories.map((category) => ({
          ...category,
          productCount: category.products?.length || 0,
        })),
      })
    } catch (error) {
      console.error("Get categories error:", error)
      res.status(500).json({ message: "Internal server error" })
    }
  }

  getCategoryById = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const category = await this.categoryRepository.findOne({
        where: { id: Number.parseInt(id), isActive: true },
        relations: ["products"],
      })

      if (!category) {
        return res.status(404).json({ message: "Category not found" })
      }

      res.json({
        message: "Category retrieved successfully",
        category: {
          ...category,
          productCount: category.products?.length || 0,
        },
      })
    } catch (error) {
      console.error("Get category error:", error)
      res.status(500).json({ message: "Internal server error" })
    }
  }

  updateCategory = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const { error, value } = updateCategorySchema.validate(req.body)
      if (error) {
        return res.status(400).json({
          message: "Validation error",
          errors: error.details.map((detail) => detail.message),
        })
      }

      const category = await this.categoryRepository.findOne({ where: { id: Number.parseInt(id) } })
      if (!category) {
        return res.status(404).json({ message: "Category not found" })
      }

      // Check if name already exists (if name is being updated)
      if (value.name && value.name !== category.name) {
        const existingCategory = await this.categoryRepository.findOne({ where: { name: value.name } })
        if (existingCategory) {
          return res.status(409).json({ message: "Category with this name already exists" })
        }
      }

      await this.categoryRepository.update(Number.parseInt(id), value)
      const updatedCategory = await this.categoryRepository.findOne({ where: { id: Number.parseInt(id) } })

      res.json({
        message: "Category updated successfully",
        category: updatedCategory,
      })
    } catch (error) {
      console.error("Update category error:", error)
      res.status(500).json({ message: "Internal server error" })
    }
  }

  deleteCategory = async (req: Request, res: Response) => {
    try {
      const { id } = req.params
      const category = await this.categoryRepository.findOne({
        where: { id: Number.parseInt(id) },
        relations: ["products"],
      })

      if (!category) {
        return res.status(404).json({ message: "Category not found" })
      }

      // Check if category has products
      if (category.products && category.products.length > 0) {
        return res.status(400).json({
          message: "Cannot delete category with existing products. Please move or delete products first.",
        })
      }

      await this.categoryRepository.remove(category)

      res.json({ message: "Category deleted successfully" })
    } catch (error) {
      console.error("Delete category error:", error)
      res.status(500).json({ message: "Internal server error" })
    }
  }
}

