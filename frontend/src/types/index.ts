export interface User {
  id: number
  email: string
  firstName: string
  lastName: string
  phone?: string
  address?: string
  role: "admin" | "customer"
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Category {
  id: number
  name: string
  description?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
  productCount?: number
}

export interface Product {
  id: number
  name: string
  description: string
  price: number
  stockQuantity: number
  images: string[]
  tags: string[]
  isActive: boolean
  sku?: string
  brand?: string
  specifications?: string
  category: Category
  categoryId: number
  createdAt: string
  updatedAt: string
}

export interface ProductFilters {
  page?: number
  limit?: number
  search?: string
  category?: number
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  tags?: string
  sortBy?: "name" | "price" | "createdAt" | "stockQuantity"
  sortOrder?: "ASC" | "DESC"
}

export interface ProductResponse {
  message: string
  products: Product[]
  pagination: {
    currentPage: number
    totalPages: number
    totalItems: number
    itemsPerPage: number
    hasNextPage: boolean
    hasPreviousPage: boolean
  }
}

export interface AuthResponse {
  message: string
  user: User
  token: string
}

export interface ApiError {
  message: string
  errors?: string[]
}
