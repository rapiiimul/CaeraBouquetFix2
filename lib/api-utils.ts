// Utility functions untuk API responses
import { NextResponse } from "next/server"

export interface ApiResponse<T = any> {
  success: boolean
  message: string
  data?: T
  error?: string
}

export const successResponse = <T,>(
  data: T,
  message: string = "Success",
  status: number = 200
) => {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
    } as ApiResponse<T>,
    { status }
  )
}

export const errorResponse = (
  message: string = "Error",
  error?: any,
  status: number = 400
) => {
  return NextResponse.json(
    {
      success: false,
      message,
      error: error?.message || error,
    } as ApiResponse,
    { status }
  )
}

export const validateRequired = (
  data: Record<string, any>,
  fields: string[]
): { valid: boolean; missing: string[] } => {
  const missing = fields.filter((field) => !data[field])
  return {
    valid: missing.length === 0,
    missing,
  }
}

export const validateEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

// Simulasi JWT token (gunakan library real seperti jsonwebtoken dalam production)
export const generateToken = (userId: string): string => {
  return Buffer.from(JSON.stringify({ userId, iat: Date.now() })).toString(
    "base64"
  )
}

export const generateVerificationToken = (email: string): string => {
  return Buffer.from(`${email}:${Date.now()}`).toString("base64")
}

export const verifyToken = (token: string): { userId: string } | null => {
  try {
    const decoded = JSON.parse(Buffer.from(token, "base64").toString())
    return decoded
  } catch {
    return null
  }
}

export const getAuthToken = (request: Request): string | null => {
  const authHeader = request.headers.get("authorization")
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null
  }
  return authHeader.slice(7)
}
