import Joi from "joi"

export const createProductSchema = Joi.object({
  name: Joi.string().min(2).max(255).required().messages({
    "string.min": "Product name must be at least 2 characters long",
    "string.max": "Product name cannot exceed 255 characters",
    "any.required": "Product name is required",
  }),
  description: Joi.string().min(10).required().messages({
    "string.min": "Product description must be at least 10 characters long",
    "any.required": "Product description is required",
  }),
  price: Joi.number().positive().precision(2).required().messages({
    "number.positive": "Price must be a positive number",
    "any.required": "Price is required",
  }),
  stockQuantity: Joi.number().integer().min(0).required().messages({
    "number.integer": "Stock quantity must be an integer",
    "number.min": "Stock quantity cannot be negative",
    "any.required": "Stock quantity is required",
  }),
  categoryId: Joi.number().integer().positive().required().messages({
    "number.integer": "Category ID must be an integer",
    "number.positive": "Category ID must be positive",
    "any.required": "Category is required",
  }),
  tags: Joi.array().items(Joi.string().trim()).optional(),
  sku: Joi.string().max(50).optional(),
  brand: Joi.string().max(100).optional(),
  specifications: Joi.string().optional(),
})

export const updateProductSchema = Joi.object({
  name: Joi.string().min(2).max(255).optional(),
  description: Joi.string().min(10).optional(),
  price: Joi.number().positive().precision(2).optional(),
  stockQuantity: Joi.number().integer().min(0).optional(),
  categoryId: Joi.number().integer().positive().optional(),
  tags: Joi.array().items(Joi.string().trim()).optional(),
  sku: Joi.string().max(50).optional(),
  brand: Joi.string().max(100).optional(),
  specifications: Joi.string().optional(),
  isActive: Joi.boolean().optional(),
})

export const createCategorySchema = Joi.object({
  name: Joi.string().min(2).max(100).required().messages({
    "string.min": "Category name must be at least 2 characters long",
    "string.max": "Category name cannot exceed 100 characters",
    "any.required": "Category name is required",
  }),
  description: Joi.string().optional(),
})

export const updateCategorySchema = Joi.object({
  name: Joi.string().min(2).max(100).optional(),
  description: Joi.string().optional(),
  isActive: Joi.boolean().optional(),
})

export const productQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20),
  search: Joi.string().optional(),
  category: Joi.number().integer().positive().optional(),
  minPrice: Joi.number().positive().optional(),
  maxPrice: Joi.number().positive().optional(),
  inStock: Joi.boolean().optional(),
  tags: Joi.string().optional(), // comma-separated tags
  sortBy: Joi.string().valid("name", "price", "createdAt", "stockQuantity").default("createdAt"),
  sortOrder: Joi.string().valid("ASC", "DESC").default("DESC"),
})
