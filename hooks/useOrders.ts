import { useEffect, useState, useCallback } from 'react'
import { useAuth } from '@/lib/auth-context'
import { apiClient } from '@/lib/api-client'

export interface Order {
  order_id: number
  product_name: string
  quantity: number
  status: 'created' | 'processing' | 'completed' | 'cancelled'
  created_at: string
}

interface UseOrdersReturn {
  orders: Order[]
  isLoading: boolean
  error: string | null
  totalOrders: number
  hasMore: boolean
  page: number
  setPage: (page: number) => void
  refetch: () => Promise<void>
  createOrder: (data: {
    product_id: number
    quantity: number
    delivery_address: string
    notes?: string
  }) => Promise<any>
  isAuthenticated: boolean
}

/**
 * Hook untuk fetch dan manage user orders
 * Otomatis fetch ketika user sudah login
 */
export function useOrders(
  initialPage: number = 1,
  filters?: {
    status?: string
    search?: string
    ordering?: string
  }
): UseOrdersReturn {
  const { tokens, isAuthenticated } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [totalOrders, setTotalOrders] = useState(0)
  const [page, setPage] = useState(initialPage)

  const fetchOrders = useCallback(async (pageNum: number = page) => {
    if (!isAuthenticated || !tokens?.access) {
      setOrders([])
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const response = await apiClient.getOrders(tokens.access, {
        page: pageNum,
        ...filters,
      })

      // Handle paginated response
      const ordersList = Array.isArray(response.results) ? response.results : response
      setOrders(ordersList)
      
      if (response.count !== undefined) {
        setTotalOrders(response.count)
      }
    } catch (err: any) {
      console.error('Failed to fetch orders:', err)
      setError(err.message || 'Gagal mengambil riwayat pesanan')
    } finally {
      setIsLoading(false)
    }
  }, [isAuthenticated, tokens, page, filters])

  // Auto-fetch orders when authentication changes or page changes
  useEffect(() => {
    if (isAuthenticated) {
      fetchOrders(page)
    } else {
      setOrders([])
      setTotalOrders(0)
    }
  }, [isAuthenticated, page, fetchOrders])

  const createNewOrder = useCallback(async (orderData: {
    product_id: number
    quantity: number
    delivery_address: string
    notes?: string
  }) => {
    if (!isAuthenticated || !tokens?.access) {
      throw new Error('User tidak terautentikasi')
    }

    try {
      const result = await apiClient.createOrder(orderData, tokens.access)
      
      // Refresh orders after creating new one
      await fetchOrders(1)
      setPage(1)
      
      return result
    } catch (err: any) {
      console.error('Failed to create order:', err)
      throw err
    }
  }, [isAuthenticated, tokens, fetchOrders])

  const hasMore = totalOrders > orders.length

  return {
    orders,
    isLoading,
    error,
    totalOrders,
    hasMore,
    page,
    setPage,
    refetch: () => fetchOrders(page),
    createOrder: createNewOrder,
    isAuthenticated,
  }
}
