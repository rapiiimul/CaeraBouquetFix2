import { NextRequest } from "next/server"
import {
  getProductById,
  updateProduct,
  deleteProduct,
} from "@/lib/db"
import {
  successResponse,
  errorResponse,
} from "@/lib/api-utils"

// GET /api/products/[id]
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const product = getProductById(params.id)

    if (!product) {
      return errorResponse("Product not found", null, 404)
    }

    return successResponse(product, "Product retrieved successfully")
  } catch (error) {
    return errorResponse("Failed to fetch product", error, 500)
  }
}

// PUT /api/products/[id]
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()

    const product = getProductById(params.id)
    if (!product) {
      return errorResponse("Product not found", null, 404)
    }

    const updated = updateProduct(params.id, body)

    return successResponse(updated, "Product updated successfully")
  } catch (error) {
    return errorResponse("Failed to update product", error, 500)
  }
}

// DELETE /api/products/[id]
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const product = getProductById(params.id)
    if (!product) {
      return errorResponse("Product not found", null, 404)
    }

    deleteProduct(params.id)

    return successResponse(null, "Product deleted successfully", 200)
  } catch (error) {
    return errorResponse("Failed to delete product", error, 500)
  }
}
