"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { Link, Navigate, useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { ArrowRight, Eye, EyeOff, Lock, Mail, User, UserPlus } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"

interface RegisterFormData {
  firstName: string
  lastName: string
  email: string
  phone?: string
  address?: string
  password: string
  confirmPassword: string
}

const Register: React.FC = () => {
  const { register: registerUser, user, isAuthenticated, loading } = useAuth()
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>()

  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate(user?.role === "admin" ? "/admin" : "/", { replace: true })
    }
  }, [isAuthenticated, loading, navigate, user?.role])

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setSubmitting(true)
      await registerUser({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        address: data.address,
        password: data.password,
      })
      navigate("/", { replace: true })
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-secondary-50">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600" />
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to={user?.role === "admin" ? "/admin" : "/"} replace />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <div className="max-w-6xl mx-auto min-h-screen grid lg:grid-cols-2">
        <div className="hidden lg:flex flex-col justify-between p-12 bg-primary-700 text-white">
          <div>
            <Link to="/" className="inline-flex items-center space-x-2">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <span className="font-bold text-xl">S</span>
              </div>
              <span className="text-2xl font-bold">SurgicalShop</span>
            </Link>
            <div className="mt-20 max-w-md">
              <p className="text-primary-100 uppercase tracking-[0.25em] text-sm mb-4">Join us today</p>
              <h1 className="text-4xl font-bold leading-tight mb-6">Create your account in a minute and start shopping.</h1>
              <p className="text-primary-100 text-lg leading-8">
                Save your details and get a smoother account experience.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm text-primary-100">
            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
              <UserPlus className="w-5 h-5 mb-2 text-white" />
              Quick sign up
            </div>
            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
              <User className="w-5 h-5 mb-2 text-white" />
              Personal account area
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center px-4 py-8 sm:px-6 sm:py-10 lg:px-12 lg:py-12">
          <div className="w-full max-w-md">
            <div className="lg:hidden flex items-center justify-center mb-8">
              <Link to="/" className="inline-flex items-center space-x-2">
                <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-xl">S</span>
                </div>
                <span className="text-2xl font-bold text-gray-900">SurgicalShop</span>
              </Link>
            </div>

            <div className="card p-6 sm:p-8 shadow-lg">
              <div className="mb-8">
                <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-2">Register</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Create your account</h2>
                <p className="text-gray-600 mt-2">Fill in your details to get started.</p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      First name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      className="input"
                      placeholder="John"
                      {...register("firstName", {
                        required: "First name is required",
                        minLength: { value: 2, message: "First name must be at least 2 characters" },
                      })}
                    />
                    {errors.firstName && <p className="mt-2 text-sm text-red-600">{errors.firstName.message}</p>}
                  </div>

                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Last name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      className="input"
                      placeholder="Doe"
                      {...register("lastName", {
                        required: "Last name is required",
                        minLength: { value: 2, message: "Last name must be at least 2 characters" },
                      })}
                    />
                    {errors.lastName && <p className="mt-2 text-sm text-red-600">{errors.lastName.message}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      className="input pl-10"
                      placeholder="you@example.com"
                      {...register("email", { required: "Email is required" })}
                    />
                  </div>
                  {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email.message}</p>}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone number
                  </label>
                  <input id="phone" type="tel" className="input" placeholder="98XXXXXXXX" {...register("phone")} />
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                    Address
                  </label>
                  <input id="address" type="text" className="input" placeholder="Your street address" {...register("address")} />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      className="input pl-10 pr-10"
                      placeholder="Create a strong password"
                      {...register("password", {
                        required: "Password is required",
                        minLength: { value: 8, message: "Password must be at least 8 characters" },
                        validate: (value) =>
                          /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value) ||
                          "Password must include uppercase, lowercase, and a number",
                      })}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((current) => !current)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="mt-2 text-sm text-red-600">{errors.password.message}</p>}
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      autoComplete="new-password"
                      className="input pl-10 pr-10"
                      placeholder="Repeat your password"
                      {...register("confirmPassword", {
                        required: "Please confirm your password",
                        validate: (value) => value === watch("password") || "Passwords do not match",
                      })}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((current) => !current)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="mt-2 text-sm text-red-600">{errors.confirmPassword.message}</p>}
                </div>

                <button type="submit" className="btn btn-primary w-full h-11 mt-2" disabled={submitting}>
                  {submitting ? "Creating account..." : "Create account"}
                  {!submitting && <ArrowRight className="w-4 h-4 ml-2" />}
                </button>
              </form>

              <p className="mt-6 text-sm text-gray-600 text-center">
                Already have an account?{" "}
                <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-700">
                  Sign in
                </Link>
              </p>
            </div>

            <div className="lg:hidden mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600">
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <UserPlus className="w-5 h-5 mb-2 text-primary-600" />
                Quick sign up
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <User className="w-5 h-5 mb-2 text-primary-600" />
                Personal account area
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register