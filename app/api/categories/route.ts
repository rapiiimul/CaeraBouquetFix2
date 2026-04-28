import { NextRequest } from "next/server"
import { getCategories } from "@/lib/db"
import { successResponse, errorResponse } from "@/lib/api-utils"

// GET /api/categories
export async function GET(request: NextRequest) {
  try {
    const categories = getCategories()
    return successResponse(categories, "Categories retrieved successfully")
  } catch (error) {
    return errorResponse("Failed to fetch categories", error, 500)
  }
}
