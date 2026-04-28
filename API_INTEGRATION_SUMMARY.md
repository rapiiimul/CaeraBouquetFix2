# API Integration Summary - Caera Bouquet Frontend

Dokumentasi lengkap integrasi semua endpoint dari backend API yang tersedia di https://api.caerabouquet.shop/api/docs/

## 📊 Status Integrasi

✅ **Semua 13 endpoint sudah terintegrasi** ke dalam `lib/api-client.ts`

---

## 🔐 Authentication Endpoints

### 1. Login - `POST /api/auth/login/`
**Method:** `login(data: { email: string; password: string })`

Mendapatkan access token dan refresh token untuk autentikasi pengguna.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Usage in Component:**
```typescript
const { access, refresh } = await apiClient.login({ 
  email: "user@example.com", 
  password: "password123" 
})
```

---

### 2. Register - `POST /api/auth/register/`
**Method:** `register(data: { email: string; password: string; name: string })`

Membuat akun pengguna baru dengan email, nama, dan password.

**Request:**
```json
{
  "email": "newuser@example.com",
  "name": "John Doe",
  "password": "SecurePassword123!"
}
```

**Response:**
```json
{
  "message": "User registered successfully"
}
```

**Usage in Component:**
```typescript
await apiClient.register({
  email: "newuser@example.com",
  name: "John Doe",
  password: "SecurePassword123!"
})
```

---

### 3. Refresh Token - `POST /api/auth/token/refresh/`
**Method:** `refreshToken(refresh: string)`

Menghasilkan access token baru menggunakan refresh token yang masih valid.

**Request:**
```json
{
  "refresh": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "access": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Usage in Component:**
```typescript
const { access } = await apiClient.refreshToken(refreshToken)
```

---

### 4. Verify Email - `GET /api/auth/verify-email/`
**Method:** `verifyEmail(token: string)`

Memverifikasi email pengguna berdasarkan token verifikasi.

**Query Parameters:**
- `token` (required) - Token verifikasi dari email

**Response:**
```json
{
  "message": "Email berhasil diverifikasi."
}
```

**Usage in Component:**
```typescript
await apiClient.verifyEmail("9a3a1d9f6e4d4c67b5933c70ef4d24d1")
```

---

## 📦 Products Endpoints

### 5. Get Products List - `GET /api/products/`
**Method:** `getProducts(filters?: { category?: number; ordering?: string; search?: string; page?: number })`

Menampilkan daftar produk bouquet dengan support pagination, filter, dan pencarian.

**Query Parameters:**
- `category` (optional) - Filter by kategori ID
- `ordering` (optional) - Urutkan: `price`, `-price`, `created_at`, `-created_at`
- `search` (optional) - Cari berdasarkan nama/deskripsi
- `page` (optional) - Nomor halaman

**Response:**
```json
{
  "count": 45,
  "next": "https://api.caerabouquet.shop/api/products/?page=2",
  "previous": null,
  "results": [
    {
      "id": 1,
      "external_product_id": "B001",
      "name": "Rose Premium Bouquet",
      "price": "175000",
      "category": "Kategori: Romantis",
      "description": "Buket mawar premium pilihan...",
      "image_url": "https://..."
    }
  ]
}
```

**Usage in Component:**
```typescript
// Get all products
const allProducts = await apiClient.getProducts()

// Get dengan filter
const filtered = await apiClient.getProducts({
  category: 1,
  search: "rose",
  page: 1
})

// Get dengan pengurutan
const sorted = await apiClient.getProducts({
  ordering: "-price"
})
```

---

### 6. Get Product by ID - `GET /api/products/{id}/`
**Method:** `getProductById(id: number | string)`

Menampilkan detail satu produk bouquet berdasarkan ID.

**Path Parameters:**
- `id` (required) - Product ID

**Response:**
```json
{
  "id": 1,
  "external_product_id": "B001",
  "name": "Rose Premium Bouquet",
  "price": "175000",
  "category": "Kategori: Romantis",
  "description": "Buket mawar premium pilihan terbaik...",
  "image_url": "https://..."
}
```

**Usage in Component:**
```typescript
const product = await apiClient.getProductById(1)
```

---

## 🏷️ Categories Endpoints

### 7. Get Categories List - `GET /api/categories/`
**Method:** `getCategories(page?: number)`

Menampilkan daftar kategori produk dengan pagination.

**Query Parameters:**
- `page` (optional) - Nomor halaman

**Response:**
```json
{
  "count": 5,
  "next": null,
  "previous": null,
  "results": [
    {
      "id": 1,
      "name": "Romantis"
    },
    {
      "id": 2,
      "name": "Pernikahan"
    }
  ]
}
```

**Usage in Component:**
```typescript
const categories = await apiClient.getCategories()
```

---

### 8. Get Category by ID - `GET /api/categories/{id}/`
**Method:** `getCategoryById(id: number | string)`

Menampilkan detail satu kategori produk berdasarkan ID.

**Path Parameters:**
- `id` (required) - Category ID

**Response:**
```json
{
  "id": 1,
  "name": "Romantis"
}
```

**Usage in Component:**
```typescript
const category = await apiClient.getCategoryById(1)
```

---

## 📋 Orders Endpoints

### 9. Get Orders List - `GET /api/orders/`
**Method:** `getOrders(token: string, filters?: { ordering?: string; page?: number; search?: string; status?: string })`

Menampilkan riwayat pesanan pengguna yang sudah login.

**Authentication:** Requires Bearer token

**Query Parameters:**
- `ordering` (optional) - Urutkan: `created_at`, `-created_at`, `total_price`, `-total_price`
- `page` (optional) - Nomor halaman
- `search` (optional) - Cari berdasarkan nama produk
- `status` (optional) - Filter: `created`, `paid`, `cancelled`, dll

**Response:**
```json
{
  "count": 123,
  "next": "https://api.caerabouquet.shop/api/orders/?page=2",
  "previous": null,
  "results": [
    {
      "order_id": 12,
      "product_name": "Rose Bouquet Deluxe",
      "quantity": 2,
      "status": "created",
      "created_at": "2026-03-24T23:40:00+07:00"
    }
  ]
}
```

**Usage in Component:**
```typescript
// Get semua pesanan
const orders = await apiClient.getOrders(accessToken)

// Get dengan filter
const filtered = await apiClient.getOrders(accessToken, {
  status: "paid",
  ordering: "-created_at",
  page: 1
})

// Get dengan search
const searched = await apiClient.getOrders(accessToken, {
  search: "Rose"
})
```

---

### 10. Create Order - `POST /api/orders/`
**Method:** `createOrder(data: { product_id: number; quantity: number; delivery_address: string; notes?: string }, token: string)`

Membuat pesanan baru untuk produk tertentu.

**Authentication:** Requires Bearer token

**Request Body:**
```json
{
  "product_id": 3,
  "quantity": 2,
  "delivery_address": "Jl. Melati No. 8, Jakarta",
  "notes": "Mohon dikirim sebelum pukul 17.00"
}
```

**Response:**
```json
{
  "order_id": 12,
  "status": "created"
}
```

**Usage in Component:**
```typescript
const newOrder = await apiClient.createOrder({
  product_id: 3,
  quantity: 2,
  delivery_address: "Jl. Melati No. 8, Jakarta",
  notes: "Mohon dikirim sebelum pukul 17.00"
}, accessToken)
```

---

## 👤 User Profile Endpoints

### 11. Get User Profile - `GET /api/users/profile/`
**Method:** `getProfile(token: string)`

Menampilkan profil pengguna yang sedang login.

**Authentication:** Requires Bearer token

**Response:**
```json
{
  "id": 1,
  "email": "user@example.com",
  "name": "John Doe",
  "created_at": "2026-01-15T10:30:00+07:00"
}
```

**Usage in Component:**
```typescript
const profile = await apiClient.getProfile(accessToken)
```

---

## 🤖 Recommendations Endpoints

### 12. Get Recommendations - `GET /api/recommendations/`
**Method:** `getRecommendations(params: { product_id?: string; event_type?: string; top_n?: number })`

Mendapatkan rekomendasi produk dari layanan Machine Learning.

**Query Parameters:**
- `product_id` (optional) - ID produk referensi (bisa internal atau eksternal)
- `event_type` (optional) - Tipe acara: `birthday`, `wedding`, `romantic`, dll
- `top_n` (optional) - Jumlah rekomendasi (default: 5)

**Response:**
```json
{
  "recommendations": [
    {
      "id": 12,
      "product_id": "B004",
      "name": "Birthday Bouquet",
      "price": 125000
    },
    {
      "id": 24,
      "product_id": "B010",
      "name": "Rose Premium Bouquet",
      "price": 175000
    }
  ]
}
```

**Usage in Component:**
```typescript
// Get berdasarkan product_id
const recs1 = await apiClient.getRecommendations({
  product_id: "B004",
  top_n: 4
})

// Get berdasarkan event_type
const recs2 = await apiClient.getRecommendations({
  event_type: "birthday",
  top_n: 5
})
```

**Frontend Integration:**
- Di `lib/data.ts`: Fungsi `getRecommendationsFromAPI()` dan `getPersonalizedRecommendations()`
- Di `components/home/recommendations-section.tsx`: Menampilkan rekomendasi

---

## 🏥 System Endpoints

### 13. Health Check - `GET /api/health/`
**Method:** `getHealth()`

Memeriksa status kesehatan backend API.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-04-27T15:30:00Z"
}
```

**Usage in Component:**
```typescript
const health = await apiClient.getHealth()
```

---

## 📋 Quick Reference Table

| No | Endpoint | Method | Authentication | Status |
|----|----------|--------|-----------------|--------|
| 1 | POST `/auth/login/` | login() | ❌ | ✅ |
| 2 | POST `/auth/register/` | register() | ❌ | ✅ |
| 3 | POST `/auth/token/refresh/` | refreshToken() | ❌ | ✅ |
| 4 | GET `/auth/verify-email/` | verifyEmail() | ❌ | ✅ |
| 5 | GET `/products/` | getProducts() | ❌ | ✅ |
| 6 | GET `/products/{id}/` | getProductById() | ❌ | ✅ |
| 7 | GET `/categories/` | getCategories() | ❌ | ✅ |
| 8 | GET `/categories/{id}/` | getCategoryById() | ❌ | ✅ |
| 9 | GET `/orders/` | getOrders() | ✅ | ✅ |
| 10 | POST `/orders/` | createOrder() | ✅ | ✅ |
| 11 | GET `/users/profile/` | getProfile() | ✅ | ✅ |
| 12 | GET `/recommendations/` | getRecommendations() | ❌ | ✅ |
| 13 | GET `/health/` | getHealth() | ❌ | ✅ |

---

## 🚀 Usage Example - Complete Flow

```typescript
import { apiClient } from "@/lib/api-client"

// 1. Register user
await apiClient.register({
  email: "user@example.com",
  name: "John Doe",
  password: "SecurePass123!"
})

// 2. Login
const { access, refresh } = await apiClient.login({
  email: "user@example.com",
  password: "SecurePass123!"
})

// 3. Get products
const products = await apiClient.getProducts({ search: "rose" })

// 4. Create order
const order = await apiClient.createOrder({
  product_id: 1,
  quantity: 2,
  delivery_address: "Jl. Main Street",
  notes: "Please deliver today"
}, access)

// 5. Get orders history
const orders = await apiClient.getOrders(access)

// 6. Get recommendations
const recommendations = await apiClient.getRecommendations({
  product_id: "B004",
  top_n: 4
})

// 7. Get user profile
const profile = await apiClient.getProfile(access)

// 8. Health check
const health = await apiClient.getHealth()
```

---

## 📝 Error Handling

Semua method dalam `ApiClient` menggunakan error handling konsisten:

```typescript
try {
  const data = await apiClient.getProducts()
} catch (error) {
  console.error("API Error:", error.message)
  // Handle error appropriately
}
```

Error responses dari API:
- `401` - Unauthorized (token tidak valid/expired)
- `400` - Bad Request (parameter tidak valid)
- `404` - Not Found (resource tidak ditemukan)
- `500` - Server Error (masalah di backend)
- `503` - Service Unavailable (API sedang offline)

---

## 🔄 Token Management

Token disimpan dan dikelola di:
- `lib/auth-context.tsx` - Context untuk autentikasi
- `lib/api-utils.ts` - Utility untuk token management

Setiap request yang memerlukan autentikasi akan otomatis mengirim Bearer token di header:
```
Authorization: Bearer <access_token>
```

---

## 📁 File-File Terkait

- **API Client**: `lib/api-client.ts`
- **Data Fetching**: `lib/data.ts`
- **Auth Context**: `lib/auth-context.tsx`
- **API Utils**: `lib/api-utils.ts`
- **Backend Docs**: https://api.caerabouquet.shop/api/docs/
- **OpenAPI Spec**: `CaeraBouquetBackendAPI.yaml`

---

## ✨ Selesai!

✅ Semua 13 endpoint dari backend API sudah terintegrasi penuh ke frontend dengan:
- Type-safe method signatures
- Proper error handling
- Support untuk pagination, filtering, searching
- Authentication dan token management
- Seamless integration dengan React components
