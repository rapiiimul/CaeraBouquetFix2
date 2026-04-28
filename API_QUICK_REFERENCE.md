# API Quick Reference

## Quick Start

### 1. Development Server
```bash
npm run dev
```
API akan tersedia di `http://localhost:3000/api`

### 2. Testing Endpoints

#### Register User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "name": "John Doe"
  }'
```

#### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

#### Get All Products
```bash
curl http://localhost:3000/api/products
```

#### Get Products by Category
```bash
curl "http://localhost:3000/api/products?category=romantis"
```

#### Search Products
```bash
curl "http://localhost:3000/api/products?search=mawar"
```

#### Get All Categories
```bash
curl http://localhost:3000/api/categories
```

#### Create Order (perlu token)
```bash
TOKEN="your_token_here"
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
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
    "shippingAddress": "Jl. Test 123, Jakarta",
    "phone": "08123456789"
  }'
```

## API Response Format

Semua responses mengikuti format:

### Success Response
```json
{
  "success": true,
  "message": "Success message",
  "data": {
    // Data here
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error"
}
```

## HTTP Status Codes

- **200** - OK (Success)
- **201** - Created (Resource dibuat)
- **400** - Bad Request (Invalid data)
- **401** - Unauthorized (Login diperlukan)
- **403** - Forbidden (Access denied)
- **404** - Not Found (Resource tidak ada)
- **409** - Conflict (Resource sudah ada)
- **500** - Server Error

## Frontend Integration

### Import API Client
```javascript
import { apiClient } from "@/lib/api-client"
```

### Import Hooks
```javascript
import { useProducts, useAuth, useOrders } from "@/lib/hooks/useApi"
```

### Example Component
```jsx
import { useProducts } from "@/lib/hooks/useApi"

export default function ProductList() {
  const { products, loading, fetchProducts } = useProducts()

  useEffect(() => {
    fetchProducts()
  }, [])

  return (
    <div>
      {loading && <p>Loading...</p>}
      {products.map(product => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>Rp {product.price}</p>
        </div>
      ))}
    </div>
  )
}
```

## API Endpoints Summary

### Products
- `GET /api/products` - List products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/slug/:slug` - Get product by slug
- `POST /api/products` - Create product (auth required)
- `PUT /api/products/:id` - Update product (auth required)
- `DELETE /api/products/:id` - Delete product (auth required)

### Categories
- `GET /api/categories` - List categories
- `GET /api/categories/:slug` - Get category with products

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Orders
- `GET /api/orders` - Get user orders (auth required)
- `GET /api/orders/:id` - Get order details (auth required)
- `POST /api/orders` - Create order (auth required)
- `PUT /api/orders/:id` - Update order (auth required)

### Cart
- `GET /api/cart/validate` - Validate cart
- `POST /api/cart` - Calculate checkout

## Troubleshooting

### CORS Issues
Jika mengalami CORS error, ensure API dan frontend sedang berjalan di port yang sama atau configure CORS properly.

### Token Expired
Token saat ini tidak ada expiry. Untuk production, implement JWT dengan expiry time.

### Database Empty
Database menggunakan in-memory storage. Data akan hilang saat server restart. 
Untuk production, integrate dengan real database.

## Next Steps

1. Integrate dengan real database (MongoDB, PostgreSQL)
2. Add JWT token expiration
3. Implement password hashing
4. Add email verification
5. Implement payment gateway
6. Add order tracking
7. Setup admin dashboard

Untuk dokumentasi lengkap, baca: [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
