"use client"

import React from "react"

import { useQuery } from "react-query"
import { Package } from "lucide-react"
import { productApi } from "@/services/api"
import type { Product } from "@/types"

const AdminDashboard = () => {
  const { data: productsData } = useQuery("admin-products", () => productApi.getProducts({ limit: 1000 }))

  const stats = React.useMemo(() => {
    const products = productsData?.products || []

    const totalProducts = products.length
    const lowStockProducts = products.filter((product: Product) => product.stockQuantity <= 5).length

    return {
      totalProducts,
      lowStockProducts,
    }
  }, [productsData])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your store.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Products</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalProducts}</p>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Package className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Low Stock Items</p>
              <p className="text-2xl font-bold text-gray-900">{stats.lowStockProducts}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="btn btn-primary">Add New Product</button>
          <button className="btn btn-outline">Manage Categories</button>
          <button className="btn btn-outline">Export Reports</button>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
