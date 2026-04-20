"use client"

import type React from "react"
import { Link } from "react-router-dom"

const Footer: React.FC = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-gray-300 mt-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-left md:text-left">
          <div className="flex flex-col items-start md:items-start">
            <h3 className="text-white text-lg font-semibold mb-3">SurgicalShop</h3>
            <p className="max-w-sm text-sm text-gray-400">
              Professional surgical instruments and medical supplies for healthcare teams.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-start">
            <h4 className="text-white font-medium mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-white transition-colors">
                  Register
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-start md:items-start">
            <h4 className="text-white font-medium mb-3">Contact</h4>
            <p className="text-sm text-gray-400">Email: support@surgicalshop.com</p>
            <p className="text-sm text-gray-400">Phone: +977 9800000000</p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-5 sm:mt-6 pt-4 text-sm text-gray-500 text-center">
          © {year} SurgicalShop. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer