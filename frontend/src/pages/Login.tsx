"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { Eye, EyeOff, Lock, Mail, ShieldCheck, ArrowRight } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"

interface LoginFormData {
  email: string
  password: string
}

const Login: React.FC = () => {
  const { login, user, isAuthenticated, loading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const from = (location.state as { from?: { pathname?: string } } | undefined)?.from?.pathname
  const redirectTo = user?.role === "admin" ? "/admin" : from || "/"

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>()

  useEffect(() => {
    if (!loading && isAuthenticated) {
      navigate(redirectTo, { replace: true })
    }
  }, [isAuthenticated, loading, navigate, redirectTo])

  const onSubmit = async (data: LoginFormData) => {
    try {
      setSubmitting(true)
      const loggedInUser = await login(data.email, data.password)
      navigate(loggedInUser.role === "admin" ? "/admin" : from || "/", { replace: true })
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
    return <Navigate to={redirectTo} replace />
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
              <p className="text-primary-100 uppercase tracking-[0.25em] text-sm mb-4">Welcome back</p>
              <h1 className="text-4xl font-bold leading-tight mb-6">Sign in to continue managing your products.</h1>
              <p className="text-primary-100 text-lg leading-8">
                Access your dashboard and pick up right where you left off.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm text-primary-100">
            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
              <ShieldCheck className="w-5 h-5 mb-2 text-white" />
              Secure account access
            </div>
            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
              <Lock className="w-5 h-5 mb-2 text-white" />
              Secure account access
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
                <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-2">Sign in</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Welcome back</h2>
                <p className="text-gray-600 mt-2">Use your email and password to access your account.</p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                      Password
                    </label>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      className="input pl-10 pr-10"
                      placeholder="Enter your password"
                      {...register("password", {
                        required: "Password is required",
                        minLength: { value: 8, message: "Password must be at least 8 characters" },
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

                <button type="submit" className="btn btn-primary w-full h-11" disabled={submitting}>
                  {submitting ? "Signing in..." : "Sign in"}
                  {!submitting && <ArrowRight className="w-4 h-4 ml-2" />}
                </button>
              </form>

              <p className="mt-6 text-sm text-gray-600 text-center">
                Don’t have an account?{" "}
                <Link to="/register" className="font-semibold text-primary-600 hover:text-primary-700">
                  Create one
                </Link>
              </p>
            </div>

            <div className="lg:hidden mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600">
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <ShieldCheck className="w-5 h-5 mb-2 text-primary-600" />
                Secure account access
              </div>
              <div className="rounded-xl border border-gray-200 bg-white p-4">
                <Lock className="w-5 h-5 mb-2 text-primary-600" />
                Protected credentials
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login