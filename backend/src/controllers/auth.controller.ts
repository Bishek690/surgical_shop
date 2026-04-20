import type { Request, Response } from "express"
import jwt, { SignOptions } from "jsonwebtoken"
import { AppDataSource } from "../config/data-source"
import { User } from "../entities/User"
import { PasswordUtils } from "../utils/password"
import { registerSchema, loginSchema, updateProfileSchema, changePasswordSchema } from "../validation/auth.validation"
import type { AuthRequest } from "../middleware/auth"

export class AuthController {
  private userRepository = AppDataSource.getRepository(User)

  register = async (req: Request, res: Response) => {
    try {
      const { error, value } = registerSchema.validate(req.body)
      if (error) {
        return res.status(400).json({
          message: "Validation error",
          errors: error.details.map((detail) => detail.message),
        })
      }

      const { email, password, firstName, lastName, phone, address } = value

      // Check if user already exists
      const existingUser = await this.userRepository.findOne({ where: { email } })
      if (existingUser) {
        return res.status(409).json({ message: "User with this email already exists" })
      }

      // Hash password
      const hashedPassword = await PasswordUtils.hashPassword(password)

      // Create user
      const user = this.userRepository.create({
        email,
        password: hashedPassword,
        firstName,
        lastName,
        phone,
        address,
      })

      await this.userRepository.save(user)

      // Generate JWT token
      const jwtOptions: SignOptions = {
        expiresIn: "7d",
      }
      const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, jwtOptions)

      // Remove password from response
      const { password: _, ...userResponse } = user

      res.status(201).json({
        message: "User registered successfully",
        user: userResponse,
        token,
      })
    } catch (error) {
      console.error("Registration error:", error)
      res.status(500).json({ message: "Internal server error" })
    }
  }

  login = async (req: Request, res: Response) => {
    try {
      const { error, value } = loginSchema.validate(req.body)
      if (error) {
        return res.status(400).json({
          message: "Validation error",
          errors: error.details.map((detail) => detail.message),
        })
      }

      const { email, password } = value

      // Find user by email
      const user = await this.userRepository.findOne({ where: { email } })
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" })
      }

      // Check if user is active
      if (!user.isActive) {
        return res.status(401).json({ message: "Account is deactivated" })
      }

      // Verify password
      const isPasswordValid = await PasswordUtils.comparePassword(password, user.password)
      if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid email or password" })
      }

      // Generate JWT token
      const loginJwtOptions: SignOptions = {
        expiresIn: "7d",
      }
      const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, loginJwtOptions)

      // Remove password from response
      const { password: _, ...userResponse } = user

      res.json({
        message: "Login successful",
        user: userResponse,
        token,
      })
    } catch (error) {
      console.error("Login error:", error)
      res.status(500).json({ message: "Internal server error" })
    }
  }

  getProfile = async (req: AuthRequest, res: Response) => {
    try {
      const user = req.user!
      const { password: _, ...userResponse } = user

      res.json({
        message: "Profile retrieved successfully",
        user: userResponse,
      })
    } catch (error) {
      console.error("Get profile error:", error)
      res.status(500).json({ message: "Internal server error" })
    }
  }

  updateProfile = async (req: AuthRequest, res: Response) => {
    try {
      const { error, value } = updateProfileSchema.validate(req.body)
      if (error) {
        return res.status(400).json({
          message: "Validation error",
          errors: error.details.map((detail) => detail.message),
        })
      }

      const userId = req.user!.id
      const updateData = value

      await this.userRepository.update(userId, updateData)
      const updatedUser = await this.userRepository.findOne({ where: { id: userId } })

      const { password: _, ...userResponse } = updatedUser!

      res.json({
        message: "Profile updated successfully",
        user: userResponse,
      })
    } catch (error) {
      console.error("Update profile error:", error)
      res.status(500).json({ message: "Internal server error" })
    }
  }

  changePassword = async (req: AuthRequest, res: Response) => {
    try {
      const { error, value } = changePasswordSchema.validate(req.body)
      if (error) {
        return res.status(400).json({
          message: "Validation error",
          errors: error.details.map((detail) => detail.message),
        })
      }

      const { currentPassword, newPassword } = value
      const user = req.user!

      // Verify current password
      const isCurrentPasswordValid = await PasswordUtils.comparePassword(currentPassword, user.password)
      if (!isCurrentPasswordValid) {
        return res.status(400).json({ message: "Current password is incorrect" })
      }

      // Hash new password
      const hashedNewPassword = await PasswordUtils.hashPassword(newPassword)

      // Update password
      await this.userRepository.update(user.id, { password: hashedNewPassword })

      res.json({ message: "Password changed successfully" })
    } catch (error) {
      console.error("Change password error:", error)
      res.status(500).json({ message: "Internal server error" })
    }
  }
}


