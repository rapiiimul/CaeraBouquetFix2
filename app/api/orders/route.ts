import { NextRequest } from "next/server"
import {
  createOrder,
  getOrdersByUserId,
  getProductById,
} from "@/lib/db"
import {
  successResponse,
  errorResponse,
  validateRequired,
  getAuthToken,
  verifyToken,
} from "@/lib/api-utils"

// GET /api/orders - Get user's orders
export async function GET(request: NextRequest) {
  try {
    const token = getAuthToken(request)
    if (!token) {
      return errorResponse("Unauthorized", null, 401)
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return errorResponse("Invalid token", null, 401)
    }

    const orders = getOrdersByUserId(decoded.userId)
    return successResponse(orders, "Orders retrieved successfully")
  } catch (error) {
    return errorResponse("Failed to fetch orders", error, 500)
  }
}

// POST /api/orders - Create new order
export async function POST(request: NextRequest) {
  try {
    const token = getAuthToken(request)
    if (!token) {
      return errorResponse("Unauthorized", null, 401)
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return errorResponse("Invalid token", null, 401)
    }

    const body = await request.json()

    // Validasi
    const validation = validateRequired(body, [
      "items",
      "totalAmount",
      "shippingAddress",
      "phone",
    ])
    if (!validation.valid) {
      return errorResponse(
        `Missing required fields: ${validation.missing.join(", ")}`,
        null,
        400
      )
    }

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return errorResponse("Items must be a non-empty array", null, 400)
    }

    // Validasi items
    for (const item of body.items) {
      const product = getProductById(item.productId)
      if (!product) {
        return errorResponse(
          `Product ${item.productId} not found`,
          null,
          404
        )
      }
      if (!product.inStock) {
        return errorResponse(
          `Product ${product.name} is out of stock`,
          null,
          400
        )
      }
    }

    const order = createOrder({
      userId: decoded.userId,
      items: body.items,
      totalAmount: body.totalAmount,
      shippingAddress: body.shippingAddress,
      phone: body.phone,
      notes: body.notes,
      status: "pending",
    })

    return successResponse(order, "Order created successfully", 201)
  } catch (error) {
    return errorResponse("Failed to create order", error, 500)
  }
}
