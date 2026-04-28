import { NextRequest } from "next/server"
import { successResponse, errorResponse } from "@/lib/api-utils"

// Cart API untuk validate dan calculate
// GET /api/cart/validate
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const items = JSON.parse(searchParams.get("items") || "[]")

    if (!Array.isArray(items) || items.length === 0) {
      return errorResponse("Invalid items data", null, 400)
    }

    // Validate dan calculate cart
    const validatedItems = items.map((item) => ({
      ...item,
      subtotal: item.quantity * item.price,
    }))

    const totalPrice = validatedItems.reduce(
      (sum, item) => sum + item.subtotal,
      0
    )

    const discount = searchParams.get("discount") ? parseInt(searchParams.get("discount")!) : 0
    const finalTotal = Math.max(0, totalPrice - discount)

    return successResponse(
      {
        items: validatedItems,
        subtotal: totalPrice,
        discount,
        total: finalTotal,
        itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      },
      "Cart validated successfully"
    )
  } catch (error) {
    return errorResponse("Failed to validate cart", error, 500)
  }
}

// POST /api/cart/checkout
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    if (!body.items || !Array.isArray(body.items)) {
      return errorResponse("Invalid items data", null, 400)
    }

    const estimatedShipping = 25000 // Rp 25.000
    const totalPrice = body.items.reduce(
      (sum: number, item: any) => sum + item.quantity * item.price,
      0
    )

    return successResponse(
      {
        subtotal: totalPrice,
        shipping: estimatedShipping,
        total: totalPrice + estimatedShipping,
        estimatedDelivery: "3-5 hari kerja",
      },
      "Checkout summary calculated"
    )
  } catch (error) {
    return errorResponse("Failed to calculate checkout", error, 500)
  }
}
