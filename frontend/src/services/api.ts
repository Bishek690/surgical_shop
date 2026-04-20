import axios from "axios"
import type {
  Product,
  ProductResponse,
  ProductFilters,
  Category,
  User,
  AuthResponse,
} from "@/types"

// Create axios instance
const api = axios.create({
  baseURL: "http://localhost:5000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
})

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token")
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token")
      localStorage.removeItem("user")
      window.location.href = "/login"
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authApi = {
  register: async (userData: {
    email: string
    password: string
    firstName: string
    lastName: string
    phone?: string
    address?: string
  }): Promise<AuthResponse> => {
    const response = await api.post("/auth/register", userData)
    return response.data
  },

  login: async (credentials: { email: string; password: string }): Promise<AuthResponse> => {
    const response = await api.post("/auth/login", credentials)
    return response.data
  },

  getProfile: async (): Promise<{ user: User }> => {
    const response = await api.get("/auth/profile")
    return response.data
  },

  updateProfile: async (userData: Partial<User>): Promise<{ user: User }> => {
    const response = await api.put("/auth/profile", userData)
    return response.data
  },

  changePassword: async (passwordData: {
    currentPassword: string
    newPassword: string
  }): Promise<{ message: string }> => {
    const response = await api.put("/auth/change-password", passwordData)
    return response.data
  },
}

// Product API
export const productApi = {
  getProducts: async (filters?: ProductFilters): Promise<ProductResponse> => {
    const response = await api.get("/products", { params: filters })
    return response.data
  },

  getProductById: async (id: number): Promise<{ product: Product }> => {
    const response = await api.get(`/products/${id}`)
    return response.data
  },

  createProduct: async (productData: FormData): Promise<{ product: Product }> => {
    const response = await api.post("/products", productData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
    return response.data
  },

  updateProduct: async (id: number, productData: FormData): Promise<{ product: Product }> => {
    const response = await api.put(`/products/${id}`, productData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
    return response.data
  },

  deleteProduct: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete(`/products/${id}`)
    return response.data
  },
}

// Category API
export const categoryApi = {
  getCategories: async (): Promise<{ categories: Category[] }> => {
    const response = await api.get("/categories")
    return response.data
  },

  getCategoryById: async (id: number): Promise<{ category: Category }> => {
    const response = await api.get(`/categories/${id}`)
    return response.data
  },

  createCategory: async (categoryData: {
    name: string
    description?: string
  }): Promise<{ category: Category }> => {
    const response = await api.post("/categories", categoryData)
    return response.data
  },

  updateCategory: async (
    id: number,
    categoryData: { name: string; description?: string }
  ): Promise<{ category: Category }> => {
    const response = await api.put(`/categories/${id}`, categoryData)
    return response.data
  },

  deleteCategory: async (id: number): Promise<{ message: string }> => {
    const response = await api.delete(`/categories/${id}`)
    return response.data
  },
}

export default api
