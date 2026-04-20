"use client"

import type React from "react"
import { useState } from "react"
import { Link } from "react-router-dom"
import { Menu, X } from "lucide-react"

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const navLinkClass = "relative text-gray-300 hover:text-white font-medium group transition-colors after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:w-0 after:bg-white group-hover:after:w-full after:transition-all after:duration-300"

  const handleCloseMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="bg-gray-900 shadow-sm border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-white">SurgicalShop</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className={navLinkClass}>
              Home
            </Link>
            <Link to="/products" className={navLinkClass}>
              Products
            </Link>
            <Link to="/services" className={navLinkClass}>
              Services
            </Link>
            <Link to="/about" className={navLinkClass}>
              About
            </Link>
            <Link to="/contact" className={navLinkClass}>
              Contact
            </Link>
          </nav>

          <div className="hidden md:flex items-center">
            <Link
              to="/login"
              className="inline-flex items-center justify-center rounded-md bg-yellow-400 px-6 py-2 text-base font-semibold text-gray-900 hover:bg-yellow-300 transition-colors"
            >
              Login
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-white hover:bg-gray-800"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-800 py-4 space-y-3">
            <Link to="/" onClick={handleCloseMobileMenu} className="block text-gray-300 hover:text-white font-medium">
              Home
            </Link>
            <Link
              to="/products"
              onClick={handleCloseMobileMenu}
              className="block text-gray-300 hover:text-white font-medium"
            >
              Products
            </Link>
            <Link
              to="/services"
              onClick={handleCloseMobileMenu}
              className="block text-gray-300 hover:text-white font-medium"
            >
              Services
            </Link>
            <Link to="/about" onClick={handleCloseMobileMenu} className="block text-gray-300 hover:text-white font-medium">
              About
            </Link>
            <Link to="/contact" onClick={handleCloseMobileMenu} className="block text-gray-300 hover:text-white font-medium">
              Contact
            </Link>
            <div className="pt-2">
              <Link
                to="/login"
                onClick={handleCloseMobileMenu}
                className="inline-flex w-full items-center justify-center rounded-md bg-yellow-400 px-6 py-2 text-base font-semibold text-gray-900 hover:bg-yellow-300 transition-colors"
              >
                Login
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header

