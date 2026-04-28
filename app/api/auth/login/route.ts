import { NextRequest } from "next/server"
import { getUserByEmail } from "@/lib/db"
import {
  successResponse,
  errorResponse,
  validateRequired,
  generateToken,
} from "@/lib/api-utils"

// POST /api/auth/login
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const validation = validateRequired(body, ["email", "password"])
    if (!validation.valid) {
      return errorResponse(
        `Missing required fields: ${validation.missing.join(", ")}`,
        null,
        400
      )
    }

    const user = getUserByEmail(body.email)
    if (!user) {
      return errorResponse("Email not found", null, 401)
    }

    if (!user.isVerified) {
      return errorResponse(
        "Email belum diverifikasi. Silakan cek email Anda untuk memverifikasi akun.",
        null,
        403
      )
    }

    if (user.password !== body.password) {
      return errorResponse("Invalid password", null, 401)
    }

    const token = generateToken(user.id)

    return successResponse(
      {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        },
        token,
      },
      "Login successful"
    )
  } catch (error) {
    return errorResponse("Failed to login", error, 500)
  }
}
