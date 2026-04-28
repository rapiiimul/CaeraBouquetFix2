import { NextRequest } from "next/server"
import { getUserByVerificationToken, updateUser } from "@/lib/db"
import { successResponse, errorResponse, validateRequired } from "@/lib/api-utils"

// POST /api/auth/verify
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const validation = validateRequired(body, ["token"])
    if (!validation.valid) {
      return errorResponse(
        `Missing required fields: ${validation.missing.join(", ")}`,
        null,
        400
      )
    }

    const user = getUserByVerificationToken(body.token)
    if (!user) {
      return errorResponse("Token verifikasi tidak valid atau sudah kedaluwarsa", null, 404)
    }

    updateUser(user.id, {
      isVerified: true,
      verificationToken: undefined,
    })

    return successResponse(
      { email: user.email, name: user.name },
      "Email berhasil diverifikasi. Anda dapat masuk sekarang."
    )
  } catch (error) {
    return errorResponse("Failed to verify email", error, 500)
  }
}
