import { NextRequest } from "next/server"
import { getOrderById, updateOrder } from "@/lib/db"
import {
  successResponse,
  errorResponse,
  getAuthToken,
  verifyToken,
} from "@/lib/api-utils"

// GET /api/orders/[id]
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = getAuthToken(request)
    if (!token) {
      return errorResponse("Unauthorized", null, 401)
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return errorResponse("Invalid token", null, 401)
    }

    const order = getOrderById(params.id)
    if (!order) {
      return errorResponse("Order not found", null, 404)
    }

    // Check if order belongs to user
    if (order.userId !== decoded.userId) {
      return errorResponse("Forbidden", null, 403)
    }

    return successResponse(order, "Order retrieved successfully")
  } catch (error) {
    return errorResponse("Failed to fetch order", error, 500)
  }
}

// PUT /api/orders/[id]
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = getAuthToken(request)
    if (!token) {
      return errorResponse("Unauthorized", null, 401)
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return errorResponse("Invalid token", null, 401)
    }

    const order = getOrderById(params.id)
    if (!order) {
      return errorResponse("Order not found", null, 404)
    }

    // Hanya admin atau owner yang bisa update order
    if (order.userId !== decoded.userId) {
      return errorResponse("Forbidden", null, 403)
    }

    const body = await request.json()
    const updated = updateOrder(params.id, body)

    return successResponse(updated, "Order updated successfully")
  } catch (error) {
    return errorResponse("Failed to update order", error, 500)
  }
}
