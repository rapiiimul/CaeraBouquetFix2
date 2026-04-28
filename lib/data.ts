import { apiClient } from "./api-client"

export interface Product {
  id: string
  name: string
  slug: string
  price: number
  originalPrice?: number
  image: string
  category: string
  tags: string[]
  rating: number
  reviewCount: number
  description: string
  longDescription: string
  inStock: boolean
  isNew?: boolean
  isBestSeller?: boolean
  flowers: string[]
}

export interface Category {
  id: string
  name: string
  slug: string
  image: string
  productCount: number
}

// API Response interfaces
export interface ApiProduct {
  id: number
  external_product_id: string
  name: string
  price: string
  category: string
  description: string
  image_url: string | null
}

export interface ApiProductResponse {
  count: number
  next: string | null
  previous: string | null
  results: ApiProduct[]
}

// Recommendation API Response interfaces
export interface ApiRecommendation {
  id: number
  product_id: string
  name: string
  price: number
}

export interface ApiRecommendationResponse {
  recommendations: ApiRecommendation[]
}

export const categories: Category[] = [
  {
    id: "cat-1",
    name: "Pernikahan",
    slug: "pernikahan",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop",
    productCount: 24,
  },
  {
    id: "cat-2",
    name: "Ulang Tahun",
    slug: "ulang-tahun",
    image: "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=400&h=300&fit=crop",
    productCount: 18,
  },
  {
    id: "cat-3",
    name: "Romantis",
    slug: "romantis",
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400&h=300&fit=crop",
    productCount: 15,
  },
  {
    id: "cat-4",
    name: "Duka Cita",
    slug: "duka-cita",
    image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=400&h=300&fit=crop",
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

// Generate image URL based on product type
function generateProductImage(name: string, description: string): string {
  const nameLower = `${name} ${description}`.toLowerCase()
  
  if (nameLower.includes("uang") || nameLower.includes("money")) {
    return "https://images.unsplash.com/photo-1610706410614-2500c9fa2a6f?w=500&h=500&fit=crop"
  }
  if (nameLower.includes("wedding") || nameLower.includes("pernikahan")) {
    return "https://images.unsplash.com/photo-1519741497674-611481863552?w=500&h=500&fit=crop"
  }
  if (nameLower.includes("birthday") || nameLower.includes("ulang")) {
    return "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=500&h=500&fit=crop"
  }
  if (nameLower.includes("romantic") || nameLower.includes("romantis") || nameLower.includes("rose")) {
    return "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=500&h=500&fit=crop"
  }
  if (nameLower.includes("kondolence") || nameLower.includes("duka")) {
    return "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=500&h=500&fit=crop"
  }
  // Random floral bouquet images from Unsplash
  const flowerImages = [
    "https://images.unsplash.com/photo-1546527868-ccaa7ee76562?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1563241520-55c7e4d1f4b7?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1591771265615-aaf4b1cebf41?w=500&h=500&fit=crop",
    "https://images.unsplash.com/photo-1520763185298-1b434c919eba?w=500&h=500&fit=crop",
  ]
  return flowerImages[Math.floor(Math.random() * flowerImages.length)]
}

// Transform API response to Product format
function transformApiProduct(apiProduct: ApiProduct): Product {
  const nameLower = apiProduct.name.toLowerCase()
  const external_id = apiProduct.external_product_id.toLowerCase()
  
  // Generate slug from name or external_product_id
  const slug = external_id.replace(/\s+/g, "-").toLowerCase()

  // Extract flowers from name and description (best guess)
  const flowers = extractFlowers(apiProduct.name, apiProduct.description)

  // Determine if product is new or bestseller based on ID (mock logic)
  const isNew = apiProduct.id > 115
  const isBestSeller = apiProduct.id % 3 === 0

  // Determine category type with improved detection
  const combined = `${apiProduct.name} ${apiProduct.category} ${apiProduct.description}`.toLowerCase()
  
  let category = "pernikahan" // default
  if (combined.includes("uang") || combined.includes("money")) {
    category = "buket-uang"
  } else if (combined.includes("wedding") || combined.includes("pernikahan")) {
    category = "pernikahan"
  } else if (combined.includes("birthday") || combined.includes("ulang")) {
    category = "ulang-tahun"
  } else if (combined.includes("romantic") || combined.includes("romantis") || combined.includes("rose") || combined.includes("mawar")) {
    category = "romantis"
  } else if (combined.includes("condolence") || combined.includes("duka") || combined.includes("sympathy")) {
    category = "duka-cita"
  }

  const categoryType = apiProduct.category.split(":")[1]?.trim() || "Mixed"
  const categoryTags = [
    categoryType.toLowerCase(),
    category,
  ].filter(Boolean)

  return {
    id: `prod-${apiProduct.id}`,
    name: apiProduct.name,
    slug,
    price: Math.round(parseFloat(apiProduct.price)),
    image: apiProduct.image_url || generateProductImage(apiProduct.name, apiProduct.description),
    category,
    tags: [...new Set([categoryType, ...categoryTags])],
    rating: 4.5 + Math.random() * 0.4,
    reviewCount: Math.floor(50 + Math.random() * 150),
    description: apiProduct.description.substring(0, 100) + "...",
    longDescription: apiProduct.description,
    inStock: true,
    isNew,
    isBestSeller,
    flowers,
  }
}

// Extract flower types from title and description
function extractFlowers(name: string, description: string): string[] {
  const flowerKeywords: Record<string, string[]> = {
    "mawar": ["Mawar", "Rose"],
    "bunga matahari": ["Bunga Matahari", "Sunflower"],
    "peony": ["Peony", "Peony"],
    "lily": ["Lily", "Lily"],
    "tulip": ["Tulip", "Tulip"],
    "anggrek": ["Anggrek", "Orchid"],
    "daisy": ["Daisy", "Daisy"],
    "lavender": ["Lavender", "Lavender"],
    "hydrangea": ["Hydrangea", "Hydrangea"],
    "carnation": ["Carnation", "Carnation"],
    "fresh flower": ["Bunga Segar", "Fresh Flowers"],
    "artificial flower": ["Bunga Artificial", "Artificial Flowers"],
    "satin bouquet": ["Satin Bouquet", "Satin Bouquet"],
  }

  const combined = `${name} ${description}`.toLowerCase()
  const flowers: string[] = []

  for (const [keyword, flowerNames] of Object.entries(flowerKeywords)) {
    if (combined.includes(keyword)) {
      flowers.push(...flowerNames)
    }
  }

  return flowers.length > 0 ? flowers : ["Buket Bunga", "Mixed Flowers"]
}

// Cache for products
let productsCache: Product[] | null = null
let cacheTimestamp: number = 0
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

export async function fetchProducts(
  filters?: {
    category?: string
    search?: string
    page?: number
  }
): Promise<Product[]> {
  try {
    // Check cache first
    if (productsCache && Date.now() - cacheTimestamp < CACHE_DURATION) {
      return productsCache
    }

    const response = await apiClient.getProducts({
      search: filters?.search,
      page: filters?.page || 1,
    })

    const apiResponse = response as ApiProductResponse
    const transformedProducts = apiResponse.results.map(transformApiProduct)

    const mergedProducts = mergeWithSampleMoneyBouquets(transformedProducts)

    // Cache the results
    productsCache = mergedProducts
    cacheTimestamp = Date.now()

    return mergedProducts
  } catch (error) {
    console.error("Failed to fetch products from API:", error)
    // Return empty array on error (or could return cached data)
    return []
  }
}

const sampleMoneyBouquetProducts: Product[] = [
  {
    id: "sample-prod-1",
    name: "Buket Uang Hadiah 150K",
    slug: "buket-uang-hadiah-150k",
    price: 150000,
    image: "https://images.unsplash.com/photo-1610706410614-2500c9fa2a6f?w=500&h=500&fit=crop",
    category: "buket-uang",
    tags: ["buket uang", "hadiah", "150k"],
    rating: 4.7,
    reviewCount: 65,
    description: "Buket uang dengan kemasan elegan, cocok untuk hadiah ulang tahun dan pernikahan.",
    longDescription: "Pilihan buket uang 150K dengan desain elegan, dilengkapi pita mewah dan kartu ucapan.",
    inStock: true,
    isNew: true,
    flowers: ["Uang Tunai", "Kemasan Cantik"],
  },
  {
    id: "sample-prod-2",
    name: "Buket Uang Anniversary 200K",
    slug: "buket-uang-anniversary-200k",
    price: 200000,
    image: "https://images.unsplash.com/photo-1610706410614-2500c9fa2a6f?w=500&h=500&fit=crop",
    category: "buket-uang",
    tags: ["buket uang", "anniversary", "200k"],
    rating: 4.8,
    reviewCount: 45,
    description: "Buket uang spesial anniversary dengan tampilan mewah dan modern.",
    longDescription: "Buket Uang Anniversary 200K hadir dengan uang tunai terlipat rapi dan dekorasi pita emas.",
    inStock: true,
    isBestSeller: true,
    flowers: ["Uang Tunai", "Pita Emas"],
  },
  {
    id: "sample-prod-3",
    name: "Buket Uang Serba 250K",
    slug: "buket-uang-serba-250k",
    price: 250000,
    image: "https://images.unsplash.com/photo-1610706410614-2500c9fa2a6f?w=500&h=500&fit=crop",
    category: "buket-uang",
    tags: ["buket uang", "serba", "250k"],
    rating: 4.9,
    reviewCount: 52,
    description: "Buket uang 250K dengan dekorasi bunga artificial dan uang terlipat apik.",
    longDescription: "Buket Uang Serba 250K memberikan sentuhan kreatif untuk hadiah sahabat, keluarga, atau kolega.",
    inStock: true,
    isBestSeller: true,
    flowers: ["Uang Tunai", "Bunga Artificial"],
  },
]

function mergeWithSampleMoneyBouquets(products: Product[]): Product[] {
  const existingMoney = products.some((product) => product.category === "buket-uang")
  if (existingMoney) {
    return products
  }
  return [...products, ...sampleMoneyBouquetProducts]
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const products = await fetchProducts()
  return products.find((p) => p.slug === slug)
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  const products = await fetchProducts()
  return products.filter((p) => p.category.includes(category))
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const products = await fetchProducts()
  return products.filter((p) => p.isBestSeller || p.isNew).slice(0, 4)
}

export async function getNewProducts(): Promise<Product[]> {
  const products = await fetchProducts()
  return products.filter((p) => p.isNew)
}

export async function getBestSellers(): Promise<Product[]> {
  const products = await fetchProducts()
  return products.filter((p) => p.isBestSeller)
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price)
}

// Simple recommendation engine based on content-based filtering
export async function getRecommendations(
  currentProduct: Product,
  count: number = 4
): Promise<Product[]> {
  const products = await fetchProducts()
  
  const scored = products
    .filter((p) => p.id !== currentProduct.id)
    .map((product) => {
      let score = 0

      // Same category: high weight
      if (product.category === currentProduct.category) {
        score += 3
      }

      // Shared tags
      const sharedTags = product.tags.filter((t) =>
        currentProduct.tags.includes(t)
      )
      score += sharedTags.length * 2

      // Similar price range (within 30%)
      const priceDiff =
        Math.abs(product.price - currentProduct.price) / currentProduct.price
      if (priceDiff < 0.3) {
        score += 2
      } else if (priceDiff < 0.5) {
        score += 1
      }

      // Shared flowers
      const sharedFlowers = product.flowers.filter((f) =>
        currentProduct.flowers.includes(f)
      )
      score += sharedFlowers.length * 1.5

      // Boost popular products
      if (product.isBestSeller) score += 1
      if (product.rating >= 4.7) score += 0.5

      return { product, score }
    })
    .sort((a, b) => b.score - a.score)

  return scored.slice(0, count).map((s) => s.product)
}

// Transform API recommendation to Product format
function transformApiRecommendation(rec: ApiRecommendation): Product {
  // Create a product from recommendation response
  // Since API only provides minimal info, we generate defaults
  const slug = rec.product_id.toLowerCase().replace(/\s+/g, "-")
  
  return {
    id: `api-rec-${rec.id}`,
    name: rec.name,
    slug,
    price: rec.price,
    image: generateProductImage(rec.name, ""),
    category: "pernikahan", // Default category, could be enhanced with API data
    tags: [rec.product_id.toLowerCase()],
    rating: 4.5 + Math.random() * 0.4,
    reviewCount: Math.floor(50 + Math.random() * 150),
    description: rec.name,
    longDescription: rec.name,
    inStock: true,
    flowers: extractFlowers(rec.name, ""),
  }
}

// Fetch recommendations from ML API based on product_id or event_type
export async function getRecommendationsFromAPI(
  options?: {
    product_id?: string
    event_type?: string
    top_n?: number
  }
): Promise<Product[]> {
  try {
    const params = {
      product_id: options?.product_id,
      event_type: options?.event_type,
      top_n: options?.top_n || 4,
    }
    
    const response = await apiClient.getRecommendations(params)
    const apiResponse = response as ApiRecommendationResponse
    
    if (!apiResponse.recommendations || apiResponse.recommendations.length === 0) {
      return []
    }

    return apiResponse.recommendations.map(transformApiRecommendation)
  } catch (error) {
    console.error("Failed to fetch recommendations from API:", error)
    return []
  }
}

// Recommendation based on user browsing history
export async function getPersonalizedRecommendations(
  viewedProductIds: string[],
  count: number = 4
): Promise<Product[]> {
  // If no products viewed, return featured products
  if (viewedProductIds.length === 0) {
    return getFeaturedProducts()
  }

  // Try to get recommendations from API using first viewed product
  try {
    // Extract product_id from first viewed product (format: "api-rec-{id}" or "prod-{id}")
    const firstViewedId = viewedProductIds[0]
    let productId: string | undefined

    // Try to extract external product_id from the first viewed product
    const products = await fetchProducts()
    const firstProduct = products.find((p) => p.id === firstViewedId)
    
    if (firstProduct) {
      // For products from API, use their external ID if available
      productId = firstProduct.slug || firstViewedId
    }

    // If we have a product ID, try API recommendations
    if (productId) {
      const apiRecs = await getRecommendationsFromAPI({
        product_id: productId,
        top_n: count,
      })

      if (apiRecs.length > 0) {
        return apiRecs
      }
    }
  } catch (error) {
    console.error("Error fetching API recommendations, falling back to local logic:", error)
  }

  // Fallback: Use local recommendation engine based on browsing history
  const products = await fetchProducts()

  const viewedProducts = viewedProductIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean) as Product[]

  // Aggregate tags and categories from viewed products
  const tagFrequency: Record<string, number> = {}
  const categoryFrequency: Record<string, number> = {}

  viewedProducts.forEach((p) => {
    p.tags.forEach((t) => {
      tagFrequency[t] = (tagFrequency[t] || 0) + 1
    })
    categoryFrequency[p.category] = (categoryFrequency[p.category] || 0) + 1
  })

  const scored = products
    .filter((p) => !viewedProductIds.includes(p.id))
    .map((product) => {
      let score = 0

      // Category affinity
      score += (categoryFrequency[product.category] || 0) * 3

      // Tag affinity
      product.tags.forEach((t) => {
        score += (tagFrequency[t] || 0) * 2
      })

      // Boost popular
      if (product.isBestSeller) score += 1.5
      if (product.isNew) score += 1

      return { product, score }
    })
    .sort((a, b) => b.score - a.score)

  return scored.slice(0, count).map((s) => s.product)
}

// Legacy fallback products for SSR (used for static generation only)
// Fallback products for static generation (generateStaticParams)
export const products: Product[] = [
  {
    id: "prod-1",
    name: "Rose Elegance",
    slug: "rose-elegance",
    price: 450000,
    originalPrice: 550000,
    image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=500&h=500&fit=crop",
    category: "romantis",
    tags: ["mawar", "romantis", "premium"],
    rating: 4.9,
    reviewCount: 128,
    description: "Buket mawar merah dan pink yang elegan, sempurna untuk mengungkapkan cinta.",
    longDescription: "Buket Rose Elegance terdiri dari mawar merah dan pink segar pilihan terbaik, dirangkai dengan penuh perhatian dan dibungkus dengan kertas premium berwarna krem.",
    inStock: true,
    isBestSeller: true,
    flowers: ["Mawar Merah", "Mawar Pink", "Baby Breath"],
  },
  {
    id: "prod-2",
    name: "Sunny Delight",
    slug: "sunny-delight",
    price: 350000,
    image: "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=500&h=500&fit=crop",
    category: "ulang-tahun",
    tags: ["bunga matahari", "ceria", "segar"],
    rating: 4.7,
    reviewCount: 89,
    description: "Buket bunga matahari cerah yang membawa kebahagiaan di setiap momen.",
    longDescription: "Sunny Delight menghadirkan pesona bunga matahari segar yang cerah dan penuh energi.",
    inStock: true,
    isNew: true,
    flowers: ["Bunga Matahari", "Daun Hijau"],
  },
  {
    id: "prod-3",
    name: "Peony Blush",
    slug: "peony-blush",
    price: 550000,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=500&h=500&fit=crop",
    category: "pernikahan",
    tags: ["peony", "pink", "romantis"],
    rating: 4.8,
    reviewCount: 95,
    description: "Buket peony pink lembut yang menawan untuk momen istimewa.",
    longDescription: "Peony Blush menampilkan keindahan bunga peony berwarna pink lembut.",
    inStock: true,
    isBestSeller: true,
    flowers: ["Peony Pink", "Baby Breath"],
  },
  {
    id: "prod-4",
    name: "Lily Grace",
    slug: "lily-grace",
    price: 480000,
    image: "https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=500&h=500&fit=crop",
    category: "duka-cita",
    tags: ["lily", "putih", "elegan"],
    rating: 4.6,
    reviewCount: 67,
    description: "Buket lily putih oriental yang elegan dan berkelas.",
    longDescription: "Lily Grace menampilkan keanggunan bunga lily putih oriental yang harum dan megah.",
    inStock: true,
    flowers: ["Lily Putih", "Daun Hijau"],
  },
  {
    id: "prod-5",
    name: "Tulip Garden",
    slug: "tulip-garden",
    price: 420000,
    image: "https://images.unsplash.com/photo-1540763641506-b8f666f64e06?w=500&h=500&fit=crop",
    category: "ulang-tahun",
    tags: ["tulip", "warna-warni"],
    rating: 4.7,
    reviewCount: 73,
    description: "Buket tulip warna-warni yang segar dan menyegarkan.",
    longDescription: "Tulip Garden merupakan perpaduan tulip segar dalam berbagai warna cerah.",
    inStock: true,
    isNew: true,
    flowers: ["Tulip Multi Color"],
  },
  {
    id: "prod-6",
    name: "Uang Hadiah Premium 100K",
    slug: "uang-hadiah-premium-100k",
    price: 100000,
    image: "https://images.unsplash.com/photo-1610706410614-2500c9fa2a6f?w=500&h=500&fit=crop",
    category: "buket-uang",
    tags: ["buket uang", "hadiah", "premium"],
    rating: 4.8,
    reviewCount: 112,
    description: "Buket uang bernilai 100 ribu dengan kemasan cantik dan pita mewah.",
    longDescription: "Buket Uang Premium 100K adalah hadiah praktis dan menarik untuk berbagai acara. Dikemas dengan indah menggunakan kertas premium dan pita warna emas, cocok untuk hadiah pernikahan, ulang tahun, atau acara spesial lainnya.",
    inStock: true,
    isBestSeller: true,
    flowers: ["Uang Tunai", "Kemasan Premium"],
  },
  {
    id: "prod-7",
    name: "Uang Hadiah Eksklusif 250K",
    slug: "uang-hadiah-eksklusif-250k",
    price: 250000,
    image: "https://images.unsplash.com/photo-1610706410614-2500c9fa2a6f?w=500&h=500&fit=crop",
    category: "buket-uang",
    tags: ["buket uang", "hadiah eksklusif", "premium"],
    rating: 4.9,
    reviewCount: 98,
    description: "Buket uang bernilai 250 ribu dengan dekorasi bunga artificial dan kemasan elegan.",
    longDescription: "Buket Uang Eksklusif 250K menggabungkan uang tunai dengan bunga artificial berkualitas tinggi. Kemasan premium dengan sentuhan emas dan perak menciptakan tampilan yang anggun dan mewah, sempurna untuk momen istimewa.",
    inStock: true,
    isBestSeller: true,
    isNew: true,
    flowers: ["Uang Tunai", "Bunga Artificial", "Kemasan Eksklusif"],
  },
  {
    id: "prod-8",
    name: "Uang Hadiah Deluxe 500K",
    slug: "uang-hadiah-deluxe-500k",
    price: 500000,
    image: "https://images.unsplash.com/photo-1610706410614-2500c9fa2a6f?w=500&h=500&fit=crop",
    category: "buket-uang",
    tags: ["buket uang", "hadiah mewah", "deluxe"],
    rating: 4.9,
    reviewCount: 156,
    description: "Buket uang bernilai 500 ribu dengan kombinasi uang + bunga artificial premium.",
    longDescription: "Buket Uang Deluxe 500K adalah pilihan sempurna untuk hadiah spesial. Menampilkan uang tunai yang dipadukan dengan rangkaian bunga artificial premium, dikemas dalam kemasan mewah dengan dekorasi pita dan kartu ucapan khusus.",
    inStock: true,
    isBestSeller: true,
    flowers: ["Uang Tunai", "Bunga Artificial Premium", "Kemasan Deluxe"],
  },
  {
    id: "prod-9",
    name: "Uang Hadiah Pernikahan 1000K",
    slug: "uang-hadiah-pernikahan-1000k",
    price: 1000000,
    image: "https://images.unsplash.com/photo-1610706410614-2500c9fa2a6f?w=500&h=500&fit=crop",
    category: "buket-uang",
    tags: ["buket uang", "pernikahan", "hadiah premium"],
    rating: 4.95,
    reviewCount: 203,
    description: "Buket uang spesial pernikahan bernilai 1 juta dengan kemasan mewah eksklusif.",
    longDescription: "Buket Uang Pernikahan 1 Juta adalah hadiah impresif untuk acara pernikahan. Dikemas dengan sangat mewah menggunakan kemasan premium, bunga artificial pilihan, pita emas, dan disertai dengan kartu ucapan eksklusif.",
    inStock: true,
    isBestSeller: true,
    isNew: true,
    flowers: ["Uang Tunai", "Bunga Artificial Premium", "Kemasan Pernikahan"],
  },
]
