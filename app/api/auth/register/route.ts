import { NextRequest } from "next/server"
import {
  createUser,
  getUserByEmail,
} from "@/lib/db"
import {
  successResponse,
  errorResponse,
  validateEmail,
  validateRequired,
  generateVerificationToken,
} from "@/lib/api-utils"

// POST /api/auth/register
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const validation = validateRequired(body, ["email", "password", "name"])
    if (!validation.valid) {
      return errorResponse(
        `Missing required fields: ${validation.missing.join(", ")}`,
        null,
        400
      )
    }

    if (!validateEmail(body.email)) {
      return errorResponse("Invalid email format", null, 400)
    }

    if (body.password.length < 6) {
      return errorResponse("Password must be at least 6 characters", null, 400)
    }

    const existingUser = getUserByEmail(body.email)
    if (existingUser) {
      return errorResponse("Email already registered", null, 409)
    }

    const verificationToken = generateVerificationToken(body.email)

    const user = createUser({
      email: body.email,
      password: body.password,
      name: body.name,
      verificationToken,
    })

    return successResponse(
      {
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        },
        verificationToken,
      },
      "User registered successfully",
      201
    )
  } catch (error) {
    return errorResponse("Failed to register user", error, 500)
  }
}
