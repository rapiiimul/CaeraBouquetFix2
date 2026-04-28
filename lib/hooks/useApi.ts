// lib/hooks/useApi.ts
// Hook untuk menggunakan API dengan React

import { useState, useCallback } from "react"
import { apiClient } from "@/lib/api-client"

export function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchProducts = useCallback(
    async (filters?: any) => {
      try {
        setLoading(true)
        setError(null)
        const result = await apiClient.getProducts(filters)
        setProducts(result.data.products)
        return result.data
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to fetch products"
        setError(message)
      } finally {
        setLoading(false)
      }
    },
    []
  )

  return { products, loading, error, fetchProducts }
}

export function useProduct(id?: string) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchProduct = useCallback(
    async (productId: string) => {
      try {
        setLoading(true)
        setError(null)
        const result = await apiClient.getProductById(productId)
        setProduct(result.data)
        return result.data
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to fetch product"
        setError(message)
      } finally {
        setLoading(false)
      }
    },
    []
  )

  return { product, loading, error, fetchProduct }
}

export function useCategories() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchCategories = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const result = await apiClient.getCategories()
      setCategories(result.data)
      return result.data
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to fetch categories"
      setError(message)
    } finally {
      setLoading(false)
    }
  }, [])

  return { categories, loading, error, fetchCategories }
}

export function useAuth() {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const register = useCallback(
    async (email: string, password: string, name: string) => {
      try {
        setLoading(true)
        setError(null)
        const result = await apiClient.register({ email, password, name })
        setUser(result.data.user)
        setToken(result.data.token)
        localStorage.setItem("auth_token", result.data.token)
        return result.data
      } catch (err) {
        const message = err instanceof Error ? err.message : "Registration failed"
        setError(message)
      } finally {
        setLoading(false)
      }
    },
    []
  )

  const login = useCallback(
    async (email: string, password: string) => {
      try {
        setLoading(true)
        setError(null)
        const result = await apiClient.login({ email, password })
        setUser(result.data.user)
        setToken(result.data.token)
        localStorage.setItem("auth_token", result.data.token)
        return result.data
      } catch (err) {
        const message = err instanceof Error ? err.message : "Login failed"
        setError(message)
      } finally {
        setLoading(false)
      }
    },
    []
  )

  const logout = useCallback(() => {
    setUser(null)
    setToken(null)
    localStorage.removeItem("auth_token")
  }, [])

  return { user, token, loading, error, register, login, logout }
}

export function useOrders(token?: string) {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchOrders = useCallback(
    async (authToken: string) => {
      try {
        setLoading(true)
        setError(null)
        const result = await apiClient.getOrders(authToken)
        setOrders(result.data)
        return result.data
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to fetch orders"
        setError(message)
      } finally {
        setLoading(false)
      }
    },
    []
  )

  const createOrder = useCallback(
    async (orderData: any, authToken: string) => {
      try {
        setLoading(true)
        setError(null)
        const result = await apiClient.createOrder(orderData, authToken)
        setOrders((prev) => [...prev, result.data])
        return result.data
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to create order"
        setError(message)
      } finally {
        setLoading(false)
      }
    },
    []
  )

  return { orders, loading, error, fetchOrders, createOrder }
}
