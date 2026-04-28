// Database utility - dapat diganti dengan database real seperti MongoDB, PostgreSQL, dll
import { Product, Category } from "./data"

// Simulasi database produk
let productsDB: Product[] = [
  {
    id: "prod-1",
    name: "Rose Elegance",
    slug: "rose-elegance",
    price: 450000,
    originalPrice: 550000,
    image: "/images/products/rose-elegance.jpg",
    category: "romantis",
    tags: ["mawar", "romantis", "premium"],
    rating: 4.9,
    reviewCount: 128,
    description: "Buket mawar merah dan pink yang elegan, sempurna untuk mengungkapkan cinta.",
    longDescription:
      "Buket Rose Elegance terdiri dari mawar merah dan pink segar pilihan terbaik, dirangkai dengan penuh perhatian dan dibungkus dengan kertas premium berwarna krem.",
    inStock: true,
    isBestSeller: true,
    flowers: ["Mawar Merah", "Mawar Pink", "Baby Breath"],
  },
]

// Simulasi database kategori
let categoriesDB: Category[] = [
  {
    id: "cat-1",
    name: "Pernikahan",
    slug: "pernikahan",
    image: "/images/categories/wedding.jpg",
    productCount: 24,
  },
  {
    id: "cat-2",
    name: "Ulang Tahun",
    slug: "ulang-tahun",
    image: "/images/categories/birthday.jpg",
    productCount: 18,
  },
  {
    id: "cat-3",
    name: "Romantis",
    slug: "romantis",
    image: "/images/categories/romantic.jpg",
    productCount: 15,
  },
  {
    id: "cat-4",
    name: "Duka Cita",
    slug: "duka-cita",
    image: "/images/categories/sympathy.jpg",
    productCount: 10,
  },
  {
    id: "cat-5",
    name: "Buket Uang",
    slug: "buket-uang",
    image: "https://images.unsplash.com/photo-1610706410614-2500c9fa2a6f?w=400&h=300&fit=crop",
    productCount: 12,
  },
]

// Simulasi database user
interface User {
  id: string
  email: string
  password: string
  name: string
  isVerified: boolean
  verificationToken?: string
  phone?: string
  address?: string
  createdAt: Date
}

let usersDB: User[] = []

// Products Database Functions
export const getProducts = (filters?: {
  category?: string
  search?: string
  limit?: number
  offset?: number
}) => {
  let results = [...productsDB]

  if (filters?.category) {
    results = results.filter((p) => p.category === filters.category)
  }

  if (filters?.search) {
    const search = filters.search.toLowerCase()
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search) ||
        p.tags.some((t) => t.toLowerCase().includes(search))
    )
  }

  const offset = filters?.offset || 0
  const limit = filters?.limit || 10

  return {
    products: results.slice(offset, offset + limit),
    total: results.length,
    offset,
    limit,
  }
}

export const getProductById = (id: string) => {
  return productsDB.find((p) => p.id === id)
}

export const getProductBySlug = (slug: string) => {
  return productsDB.find((p) => p.slug === slug)
}

export const createProduct = (product: Omit<Product, "id">) => {
  const id = `prod-${Date.now()}`
  const newProduct = { ...product, id }
  productsDB.push(newProduct)
  return newProduct
}

export const updateProduct = (
  id: string,
  updates: Partial<Product>
) => {
  const index = productsDB.findIndex((p) => p.id === id)
  if (index === -1) return null
  productsDB[index] = { ...productsDB[index], ...updates }
  return productsDB[index]
}

export const deleteProduct = (id: string) => {
  const index = productsDB.findIndex((p) => p.id === id)
  if (index === -1) return false
  productsDB.splice(index, 1)
  return true
}

// Categories Database Functions
export const getCategories = () => {
  return categoriesDB
}

export const getCategoryBySlug = (slug: string) => {
  return categoriesDB.find((c) => c.slug === slug)
}

// Users Database Functions
export const getUserByEmail = (email: string) => {
  return usersDB.find((u) => u.email === email)
}

export const getUserByVerificationToken = (token: string) => {
  return usersDB.find((u) => u.verificationToken === token)
}

export const createUser = (userData: {
  email: string
  password: string
  name: string
  verificationToken: string
}) => {
  const id = `user-${Date.now()}`
  const user: User = {
    id,
    email: userData.email,
    password: userData.password, // NOTE: In production, hash passwords!
    name: userData.name,
    isVerified: false,
    verificationToken: userData.verificationToken,
    createdAt: new Date(),
  }
  usersDB.push(user)
  return user
}

export const getUserById = (id: string) => {
  return usersDB.find((u) => u.id === id)
}

export const updateUser = (id: string, updates: Partial<User>) => {
  const index = usersDB.findIndex((u) => u.id === id)
  if (index === -1) return null
  usersDB[index] = { ...usersDB[index], ...updates }
  return usersDB[index]
}

// Orders Database
interface OrderItem {
  productId: string
  productName: string
  quantity: number
  price: number
  subtotal: number
}

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  totalAmount: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  shippingAddress: string
  phone: string
  notes?: string
  createdAt: Date
  updatedAt: Date
}

let ordersDB: Order[] = []

export const createOrder = (orderData: Omit<Order, "id" | "createdAt" | "updatedAt">) => {
  const id = `order-${Date.now()}`
  const order: Order = {
    ...orderData,
    id,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
  ordersDB.push(order)
  return order
}

export const getOrdersByUserId = (userId: string) => {
  return ordersDB.filter((o) => o.userId === userId)
}

export const getOrderById = (id: string) => {
  return ordersDB.find((o) => o.id === id)
}

export const updateOrder = (
  id: string,
  updates: Partial<Order>
) => {
  const index = ordersDB.findIndex((o) => o.id === id)
  if (index === -1) return null
  ordersDB[index] = {
    ...ordersDB[index],
    ...updates,
    updatedAt: new Date(),
  }
  return ordersDB[index]
}
