import { NextRequest } from "next/server"
import { getProductBySlug } from "@/lib/db"
import { successResponse, errorResponse } from "@/lib/api-utils"

// GET /api/products/slug/[slug]
export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const product = getProductBySlug(params.slug)

    if (!product) {
      return errorResponse("Product not found", null, 404)
    }

    return successResponse(product, "Product retrieved successfully")
  } catch (error) {
    return errorResponse("Failed to fetch product", error, 500)
  }
}
