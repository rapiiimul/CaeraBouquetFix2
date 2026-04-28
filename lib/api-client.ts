// lib/api-client.ts
// Client untuk mengakses API dari frontend

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.caerabouquet.shop"

interface RequestOptions extends RequestInit {
  token?: string
}

class ApiClient {
  private baseURL: string

  constructor() {
    this.baseURL = API_BASE_URL.endsWith('/') ? API_BASE_URL.slice(0, -1) : API_BASE_URL
  }

  private async request<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<T> {
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
    const url = `${this.baseURL}${cleanEndpoint}`
    
    const headers: HeadersInit = {
      "Content-Type": "application/json",
      ...options.headers,
    }

    if (options.token) {
      headers.Authorization = `Bearer ${options.token}`
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      })

      if (!response.ok) {
        let errorMessage = "API request failed"
        try {
          const error = await response.json()
          errorMessage = error.message || error.detail || (typeof error === 'string' ? error : JSON.stringify(error))
        } catch (e) {
          // Fallback for non-JSON error responses
          errorMessage = `HTTP ${response.status}: ${response.statusText}`
        }
        throw new Error(errorMessage)
      }

      return response.json()
    } catch (error: any) {
      // Handle network errors, CORS, and other fetch errors
      if (error instanceof TypeError) {
        // Network error (CORS, connection refused, etc)
        const corsMessage = error.message.includes('Failed to fetch')
          ? 'Tidak dapat terhubung ke API. Periksa koneksi internet atau CORS settings.'
          : error.message
        console.error(`[API Error] Network Error: ${corsMessage}`, { url })
        throw new Error(corsMessage)
      }
      
      // Re-throw if already an Error object with our message
      if (error instanceof Error) {
        throw error
      }
      
      // Unknown error
      console.error('[API Error] Unknown error:', error)
      throw new Error('Terjadi kesalahan tidak terduga')
    }
  }

  // Products endpoints
  async getProducts(filters?: {
    category?: number
    ordering?: string
    search?: string
    page?: number
  }) {
    const params = new URLSearchParams()
    if (filters?.category) params.append("category", filters.category.toString())
    if (filters?.ordering) params.append("ordering", filters.ordering)
    if (filters?.search) params.append("search", filters.search)
    if (filters?.page) params.append("page", filters.page.toString())

    const queryString = params.toString()
    const endpoint = `/products/${queryString ? "?" + queryString : ""}`
    return this.request(endpoint)
  }

  async getProductById(id: number | string) {
    return this.request(`/products/${id}/`)
  }

  // Categories endpoints
  async getCategories(page?: number) {
    const endpoint = page ? `/categories/?page=${page}` : "/categories/"
    return this.request(endpoint)
  }

  async getCategoryById(id: number | string) {
    return this.request(`/categories/${id}/`)
  }

  // Authentication endpoints
  async register(data: { email: string; password: string; name: string }) {
    return this.request("/auth/register/", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async login(data: { email: string; password: string }) {
    return this.request("/auth/login/", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async refreshToken(refresh: string) {
    return this.request("/auth/token/refresh/", {
      method: "POST",
      body: JSON.stringify({ refresh }),
    })
  }

  async verifyEmail(token: string) {
    return this.request(`/auth/verify-email/?token=${token}`)
  }

  // Orders endpoints
  async getOrders(token: string, filters?: { 
    ordering?: string, 
    page?: number, 
    search?: string, 
    status?: string 
  }) {
    const params = new URLSearchParams()
    if (filters?.ordering) params.append("ordering", filters.ordering)
    if (filters?.page) params.append("page", filters.page.toString())
    if (filters?.search) params.append("search", filters.search)
    if (filters?.status) params.append("status", filters.status)

    const queryString = params.toString()
    const endpoint = `/orders/${queryString ? "?" + queryString : ""}`
    return this.request(endpoint, { token })
  }

  async createOrder(data: {
    product_id: number
    quantity: number
    delivery_address: string
    notes?: string
  }, token: string) {
    return this.request("/orders/", {
      method: "POST",
      body: JSON.stringify(data),
      token,
    })
  }

  // User Profile
  async getProfile(token: string) {
    return this.request("/users/profile/", { token })
  }

  // Recommendations
  async getRecommendations(params: {
    product_id?: string
    event_type?: string
    top_n?: number
  }) {
    const searchParams = new URLSearchParams()
    if (params.product_id) searchParams.append("product_id", params.product_id)
    if (params.event_type) searchParams.append("event_type", params.event_type)
    if (params.top_n) searchParams.append("top_n", params.top_n.toString())

    return this.request(`/recommendations/?${searchParams.toString()}`)
  }

  // Health check
  async getHealth() {
    return this.request("/health/")
  }
}

export const apiClient = new ApiClient()
