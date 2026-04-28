import { NextRequest } from "next/server"
import {
  getProducts,
  createProduct,
} from "@/lib/db"
import {
  successResponse,
  errorResponse,
  validateRequired,
} from "@/lib/api-utils"

// GET /api/products
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const category = searchParams.get("category") || undefined
    const search = searchParams.get("search") || undefined
    const limit = searchParams.get("limit") ? parseInt(searchParams.get("limit")!) : 10
    const offset = searchParams.get("offset") ? parseInt(searchParams.get("offset")!) : 0

    const result = getProducts({
      category,
      search,
      limit,
      offset,
    })

    return successResponse(result, "Products retrieved successfully")
  } catch (error) {
    return errorResponse("Failed to fetch products", error, 500)
  }
}

// POST /api/products
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validasi required fields
    const required = [
      "name",
      "price",
      "category",
      "image",
      "description",
      "longDescription",
      "flowers",
    ]
    const validation = validateRequired(body, required)

    if (!validation.valid) {
      return errorResponse(
        `Missing required fields: ${validation.missing.join(", ")}`,
        null,
        400
      )
    }

    // Validasi slug
    if (!body.slug) {
      body.slug = body.name.toLowerCase().replace(/\s+/g, "-")
    }

    // Set default values
    if (!body.tags) body.tags = []
    if (!body.inStock === undefined) body.inStock = true
    if (!body.rating === undefined) body.rating = 4.5
    if (!body.reviewCount === undefined) body.reviewCount = 0

    const product = createProduct(body)

    return successResponse(product, "Product created successfully", 201)
  } catch (error) {
    return errorResponse("Failed to create product", error, 500)
  }
}
