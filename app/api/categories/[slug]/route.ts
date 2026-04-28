import { NextRequest } from "next/server"
import {
  getCategoryBySlug,
  getProducts,
} from "@/lib/db"
import { successResponse, errorResponse } from "@/lib/api-utils"

// GET /api/categories/[slug]
export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const category = getCategoryBySlug(params.slug)

    if (!category) {
      return errorResponse("Category not found", null, 404)
    }

    // Get products in this category
    const productsResult = getProducts({
      category: params.slug,
      limit: 100,
    })

    return successResponse(
      {
        category,
        products: productsResult.products,
      },
      "Category retrieved successfully"
    )
  } catch (error) {
    return errorResponse("Failed to fetch category", error, 500)
  }
}
