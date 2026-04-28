# API Documentation - Flower E-Commerce

Dokumentasi lengkap untuk semua endpoints API aplikasi flower e-commerce.

## Base URL
```
http://localhost:3000/api
```

## Authentication

Beberapa endpoint memerlukan autentikasi dengan Bearer token. Kirim token di header:
```
Authorization: Bearer <token>
```

---

## 📦 Products API

### 1. Get All Products
**GET** `/products`

Query Parameters:
- `category` (optional) - Filter by category slug (e.g., "romantis", "pernikahan")
- `search` (optional) - Search product name or description
- `limit` (optional, default: 10) - Number of products to return
- `offset` (optional, default: 0) - Pagination offset

**Response Example:**
```json
{
  "success": true,
  "message": "Products retrieved successfully",
  "data": {
    "products": [
      {
        "id": "prod-1",
        "name": "Rose Elegance",
        "slug": "rose-elegance",
        "price": 450000,
        "originalPrice": 550000,
        "image": "/images/products/rose-elegance.jpg",
        "category": "romantis",
        "tags": ["mawar", "romantis", "premium"],
        "rating": 4.9,
        "reviewCount": 128,
        "description": "Buket mawar merah dan pink yang elegan...",
        "longDescription": "Buket Rose Elegance terdiri dari...",
        "inStock": true,
        "isBestSeller": true,
        "flowers": ["Mawar Merah", "Mawar Pink", "Baby Breath"]
      }
    ],
    "total": 45,
    "offset": 0,
    "limit": 10
  }
}
```

**Example Requests:**
```bash
# Get all products
curl http://localhost:3000/api/products

# Get products with filter
curl "http://localhost:3000/api/products?category=romantis&limit=5"

# Search products
curl "http://localhost:3000/api/products?search=mawar&limit=10"
```

---

### 2. Get Product by ID
**GET** `/products/:id`

Parameters:
- `id` - Product ID

**Response Example:**
```json
{
  "success": true,
  "message": "Product retrieved successfully",
  "data": {
    "id": "prod-1",
    "name": "Rose Elegance",
    ...
  }
}
```

**Example Request:**
```bash
curl http://localhost:3000/api/products/prod-1
```

---

### 3. Get Product by Slug
**GET** `/products/slug/:slug`

Parameters:
- `slug` - Product slug (e.g., "rose-elegance")

**Response Example:**
```json
{
  "success": true,
  "message": "Product retrieved successfully",
  "data": {
    "id": "prod-1",
    "name": "Rose Elegance",
    ...
  }
}
```

**Example Request:**
```bash
curl http://localhost:3000/api/products/slug/rose-elegance
```

---

### 4. Create Product
**POST** `/products` (Requires authentication)

Body:
```json
{
  "name": "Bunga Tulip Putih",
  "slug": "bunga-tulip-putih",
  "price": 300000,
  "originalPrice": 350000,
  "category": "romantis",
  "image": "/images/products/tulip.jpg",
  "description": "Buket tulip putih yang elegan",
  "longDescription": "Buket tulip putih premium dari Belanda...",
  "tags": ["tulip", "putih", "premium"],
  "flowers": ["Tulip Putih"],
  "inStock": true,
  "isBestSeller": false
}
```

**Response** (HTTP 201):
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": "prod-1234567890",
    ...
  }
}
```

---

### 5. Update Product
**PUT** `/products/:id` (Requires authentication)

Parameters:
- `id` - Product ID

Body: Any product fields to update
```json
{
  "price": 400000,
  "inStock": false
}
```

**Response:**
```json
{
  "success": true,
  "message": "Product updated successfully",
  "data": {
    "id": "prod-1",
    ...
  }
}
```

---

### 6. Delete Product
**DELETE** `/products/:id` (Requires authentication)

Parameters:
- `id` - Product ID

**Response:**
```json
{
  "success": true,
  "message": "Product deleted successfully",
  "data": null
}
```

---

## 📂 Categories API

### 1. Get All Categories
**GET** `/categories`

**Response Example:**
```json
{
  "success": true,
  "message": "Categories retrieved successfully",
  "data": [
    {
      "id": "cat-1",
      "name": "Pernikahan",
      "slug": "pernikahan",
      "image": "/images/categories/wedding.jpg",
      "productCount": 24
    },
    {
      "id": "cat-2",
      "name": "Ulang Tahun",
      "slug": "ulang-tahun",
      "image": "/images/categories/birthday.jpg",
      "productCount": 18
    }
  ]
}
```

**Example Request:**
```bash
curl http://localhost:3000/api/categories
```

---

### 2. Get Category by Slug with Products
**GET** `/categories/:slug`

Parameters:
- `slug` - Category slug

**Response Example:**
```json
{
  "success": true,
  "message": "Category retrieved successfully",
  "data": {
    "category": {
      "id": "cat-1",
      "name": "Pernikahan",
      "slug": "pernikahan",
      "image": "/images/categories/wedding.jpg",
      "productCount": 24
    },
    "products": [
      { ... },
      { ... }
    ]
  }
}
```

**Example Request:**
```bash
curl http://localhost:3000/api/categories/romantis
```

---

## 👤 Authentication API

### 1. Register
**POST** `/auth/register`

Body:
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Response** (HTTP 201):
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "user-1234567890",
      "email": "user@example.com",
      "name": "John Doe"
    },
    "token": "eyJpZCI6ICJ1c2VyLTEyMzQ1Njc4OTAifQ=="
  }
}
```

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "name": "John Doe"
  }'
```

---

### 2. Login
**POST** `/auth/login`

Body:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "user-1234567890",
      "email": "user@example.com",
      "name": "John Doe"
    },
    "token": "eyJpZCI6ICJ1c2VyLTEyMzQ1Njc4OTAifQ=="
  }
}
```

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

---

## 🛒 Orders API

### 1. Get User Orders
**GET** `/orders` (Requires authentication)

**Response:**
```json
{
  "success": true,
  "message": "Orders retrieved successfully",
  "data": [
    {
      "id": "order-1234567890",
      "userId": "user-1",
      "items": [
        {
          "productId": "prod-1",
          "productName": "Rose Elegance",
          "quantity": 2,
          "price": 450000,
          "subtotal": 900000
        }
      ],
      "totalAmount": 925000,
      "status": "pending",
      "shippingAddress": "Jl. Merdeka 123, Jakarta",
      "phone": "08123456789",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

**Example Request:**
```bash
curl http://localhost:3000/api/orders \
  -H "Authorization: Bearer <token>"
```

---

### 2. Get Order by ID
**GET** `/orders/:id` (Requires authentication)

Parameters:
- `id` - Order ID

**Response:**
```json
{
  "success": true,
  "message": "Order retrieved successfully",
  "data": {
    "id": "order-1234567890",
    ...
  }
}
```

---

### 3. Create Order
**POST** `/orders` (Requires authentication)

Body:
```json
{
  "items": [
    {
      "productId": "prod-1",
      "productName": "Rose Elegance",
      "quantity": 2,
      "price": 450000,
      "subtotal": 900000
    }
  ],
  "totalAmount": 925000,
  "shippingAddress": "Jl. Merdeka 123, Jakarta",
  "phone": "08123456789",
  "notes": "Harap dibungkus dengan cantik"
}
```

**Response** (HTTP 201):
```json
{
  "success": true,
  "message": "Order created successfully",
  "data": {
    "id": "order-1234567890",
    "userId": "user-1",
    "items": [...],
    "totalAmount": 925000,
    "status": "pending",
    "shippingAddress": "Jl. Merdeka 123, Jakarta",
    "phone": "08123456789",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "items": [
      {
        "productId": "prod-1",
        "productName": "Rose Elegance",
        "quantity": 2,
        "price": 450000,
        "subtotal": 900000
      }
    ],
    "totalAmount": 925000,
    "shippingAddress": "Jl. Merdeka 123, Jakarta",
    "phone": "08123456789"
  }'
```

---

### 4. Update Order
**PUT** `/orders/:id` (Requires authentication)

Body: Any order fields to update
```json
{
  "status": "shipped",
  "notes": "Order has been shipped"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Order updated successfully",
  "data": { ... }
}
```

---

## 🛍️ Cart API

### 1. Validate Cart
**GET** `/cart/validate`

Query Parameters:
- `items` - JSON string of cart items
- `discount` (optional) - Discount amount

**Example Request:**
```bash
curl "http://localhost:3000/api/cart/validate?items=[{\"productId\":\"prod-1\",\"quantity\":2,\"price\":450000}]&discount=50000"
```

**Response:**
```json
{
  "success": true,
  "message": "Cart validated successfully",
  "data": {
    "items": [
      {
        "productId": "prod-1",
        "quantity": 2,
        "price": 450000,
        "subtotal": 900000
      }
    ],
    "subtotal": 900000,
    "discount": 50000,
    "total": 850000,
    "itemCount": 2
  }
}
```

---

### 2. Calculate Checkout
**POST** `/cart`

Body:
```json
{
  "items": [
    {
      "productId": "prod-1",
      "quantity": 2,
      "price": 450000
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Checkout summary calculated",
  "data": {
    "subtotal": 900000,
    "shipping": 25000,
    "total": 925000,
    "estimatedDelivery": "3-5 hari kerja"
  }
}
```

---

## Error Responses

Semua error response mengikuti format:
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error information"
}
```

### Common Status Codes:
- **200** - OK
- **201** - Created
- **400** - Bad Request
- **401** - Unauthorized
- **403** - Forbidden
- **404** - Not Found
- **409** - Conflict (e.g., email already exists)
- **500** - Internal Server Error

---

## Testing dengan cURL

```bash
# 1. Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }'

# 2. Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
# Copy token dari response

# 3. Get all products
curl http://localhost:3000/api/products

# 4. Create order (ganti <token>)
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "items": [
      {
        "productId": "prod-1",
        "productName": "Rose Elegance",
        "quantity": 1,
        "price": 450000,
        "subtotal": 450000
      }
    ],
    "totalAmount": 475000,
    "shippingAddress": "Jl. Test 123",
    "phone": "081234567890"
  }'
```

---

## Next Steps

1. **Database Integration**: Ganti in-memory database dengan MongoDB, PostgreSQL, atau database real lainnya
2. **Password Hashing**: Gunakan `bcrypt` untuk hash password
3. **JWT Tokens**: Gunakan `jsonwebtoken` library untuk token yang lebih secure
4. **Rate Limiting**: Tambahkan rate limiting untuk mencegah abuse
5. **Validation**: Tambahkan validation library seperti `zod` atau `joi`
6. **Error Handling**: Improve error handling dan logging
7. **Middleware**: Tambahkan middleware untuk authentication, CORS, dll

---

Last Updated: 2024-01-15
