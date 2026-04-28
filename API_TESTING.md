# API Testing Guide

## Testing dengan VS Code REST Client

Install extension "REST Client" di VS Code, kemudian buat file `api-test.http`:

```http
### Setup Variables
@baseUrl = http://localhost:3000/api
@token = 

### 1. AUTHENTICATION

### Register New User
POST {{baseUrl}}/auth/register
Content-Type: application/json

{
  "email": "testuser@example.com",
  "password": "password123",
  "name": "Test User"
}

### Login User
POST {{baseUrl}}/auth/login
Content-Type: application/json

{
  "email": "testuser@example.com",
  "password": "password123"
}

---

### 2. PRODUCTS

### Get All Products
GET {{baseUrl}}/products

### Get Products with Filters
GET {{baseUrl}}/products?category=romantis&limit=5

### Search Products
GET {{baseUrl}}/products?search=mawar

### Get Single Product by ID
GET {{baseUrl}}/products/prod-1

### Get Product by Slug
GET {{baseUrl}}/products/slug/rose-elegance

### Create New Product
POST {{baseUrl}}/products
Content-Type: application/json
Authorization: Bearer {{token}}

{
  "name": "Tulip Putih Premium",
  "slug": "tulip-putih-premium",
  "price": 350000,
  "originalPrice": 400000,
  "category": "romantis",
  "image": "/images/products/tulip-white.jpg",
  "description": "Buket tulip putih yang indah dan segar",
  "longDescription": "Buket tulip putih premium dari Belanda yang dipilih dengan hati-hati untuk memastikan kesegaran maksimal.",
  "tags": ["tulip", "putih", "premium"],
  "flowers": ["Tulip Putih", "Daun Hijau"],
  "inStock": true,
  "rating": 4.8,
  "reviewCount": 45
}

### Update Product
PUT {{baseUrl}}/products/prod-1
Content-Type: application/json
Authorization: Bearer {{token}}

{
  "price": 500000,
  "inStock": false,
  "description": "Updated description"
}

### Delete Product
DELETE {{baseUrl}}/products/prod-1
Authorization: Bearer {{token}}

---

### 3. CATEGORIES

### Get All Categories
GET {{baseUrl}}/categories

### Get Category by Slug
GET {{baseUrl}}/categories/romantis

### Get Category by Slug (Dengan Produk)
GET {{baseUrl}}/categories/pernikahan

---

### 4. ORDERS

### Get User Orders
GET {{baseUrl}}/orders
Authorization: Bearer {{token}}

### Get Order by ID
GET {{baseUrl}}/orders/order-1234567890
Authorization: Bearer {{token}}

### Create New Order
POST {{baseUrl}}/orders
Content-Type: application/json
Authorization: Bearer {{token}}

{
  "items": [
    {
      "productId": "prod-1",
      "productName": "Rose Elegance",
      "quantity": 2,
      "price": 450000,
      "subtotal": 900000
    },
    {
      "productId": "prod-2",
      "productName": "Sunny Delight",
      "quantity": 1,
      "price": 350000,
      "subtotal": 350000
    }
  ],
  "totalAmount": 1275000,
  "shippingAddress": "Jl. Merdeka 123, Jakarta Pusat, 12190",
  "phone": "081234567890",
  "notes": "Tolong dibungkus dengan cantik, ini untuk hadiah anniversary"
}

### Update Order Status
PUT {{baseUrl}}/orders/order-1234567890
Content-Type: application/json
Authorization: Bearer {{token}}

{
  "status": "shipped",
  "notes": "Pesanan telah dikirim via JNE"
}

---

### 5. CART

### Validate Cart
GET {{baseUrl}}/cart/validate?items=[{"productId":"prod-1","quantity":2,"price":450000},{"productId":"prod-2","quantity":1,"price":350000}]&discount=50000

### Calculate Checkout
POST {{baseUrl}}/cart
Content-Type: application/json

{
  "items": [
    {
      "productId": "prod-1",
      "quantity": 2,
      "price": 450000
    },
    {
      "productId": "prod-2",
      "quantity": 1,
      "price": 350000
    }
  ]
}

---
```

## Testing dengan Postman

### 1. Import Collection

Buat Postman collection dengan struktur berikut:

```json
{
  "info": {
    "name": "Flower E-Commerce API",
    "description": "API collection untuk flower e-commerce",
    "version": 1
  },
  "auth": {
    "type": "bearer",
    "bearer": [
      {
        "key": "token",
        "value": "{{auth_token}}",
        "type": "string"
      }
    ]
  },
  "variable": [
    {
      "key": "base_url",
      "value": "http://localhost:3000/api",
      "type": "string"
    },
    {
      "key": "auth_token",
      "value": "",
      "type": "string"
    }
  ]
}
```

### 2. Test Flow

**Step 1: Register User**
```
POST {{base_url}}/auth/register
Body (raw JSON):
{
  "email": "test@example.com",
  "password": "password123",
  "name": "Test User"
}
```

**Step 2: Copy Token**
- Copy `data.token` dari response ke variable `auth_token`

**Step 3: Get Products**
```
GET {{base_url}}/products
```

**Step 4: Create Order**
```
POST {{base_url}}/orders
Body (raw JSON):
{
  "items": [...],
  "totalAmount": 125000,
  "shippingAddress": "Test Address",
  "phone": "081234567890"
}
```

## Testing dengan cURL

### Full Testing Sequence

```bash
#!/bin/bash

BASE_URL="http://localhost:3000/api"

# 1. Register
echo "1. Registering user..."
REGISTER=$(curl -s -X POST $BASE_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User"
  }')

echo $REGISTER | jq '.'

# Extract token (perlu jq installed)
TOKEN=$(echo $REGISTER | jq -r '.data.token')
echo "Token: $TOKEN"

# 2. Get Products
echo -e "\n2. Getting products..."
curl -s $BASE_URL/products | jq '.'

# 3. Get Categories
echo -e "\n3. Getting categories..."
curl -s $BASE_URL/categories | jq '.'

# 4. Create Order
echo -e "\n4. Creating order..."
curl -s -X POST $BASE_URL/orders \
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
    "shippingAddress": "Jl. Test 123",
    "phone": "081234567890"
  }' | jq '.'

# 5. Get Orders
echo -e "\n5. Getting user orders..."
curl -s $BASE_URL/orders \
  -H "Authorization: Bearer $TOKEN" | jq '.'
```

Save as `test-api.sh` and run:
```bash
chmod +x test-api.sh
./test-api.sh
```

## Testing dengan Insomnia

1. Create new Workspace
2. Create Environment variables:
   ```
   base_url: http://localhost:3000/api
   auth_token: (akan di-update setelah login)
   ```

3. Create Requests:
   - Auth Register: POST `/auth/register`
   - Auth Login: POST `/auth/login`
   - Get Products: GET `/products`
   - Create Order: POST `/orders`
   - etc

## Performance Testing

### Load Testing dengan Apache Bench

```bash
# Test GET products endpoint
ab -n 100 -c 10 http://localhost:3000/api/products

# Test dengan POST
ab -n 100 -c 10 -T "application/json" \
  -p data.json http://localhost:3000/api/orders
```

### Stress Testing dengan wrk

```bash
# Install wrk
brew install wrk

# Run stress test
wrk -t12 -c400 -d30s \
  http://localhost:3000/api/products
```

## Common Test Cases

### ✅ Successful Cases

1. **Register & Login Flow**
   - Register with valid data → 201 Created
   - Login with correct credentials → 200 OK
   - Get token in response

2. **Product Operations**
   - Get all products → 200 OK with data
   - Filter by category → 200 OK with filtered data
   - Search products → 200 OK with search results
   - Get single product → 200 OK with product data

3. **Order Operations**
   - Create order with valid data → 201 Created
   - Get user orders → 200 OK with orders list
   - Update order status → 200 OK

### ❌ Error Cases

1. **Authentication Errors**
   - Login with wrong password → 401 Unauthorized
   - Access protected endpoint without token → 401 Unauthorized
   - Invalid token → 401 Unauthorized

2. **Validation Errors**
   - Register with existing email → 409 Conflict
   - Create product without required fields → 400 Bad Request
   - Invalid email format → 400 Bad Request

3. **Not Found Errors**
   - Get non-existent product → 404 Not Found
   - Get non-existent order → 404 Not Found
   - Get non-existent category → 404 Not Found

4. **Authorization Errors**
   - Try to update other user's order → 403 Forbidden
   - Try to delete product without admin → 403 Forbidden

## Response Validation

### Valid Success Response
```json
{
  "success": true,
  "message": "...",
  "data": { ... }
}
```

### Valid Error Response
```json
{
  "success": false,
  "message": "...",
  "error": "..."
}
```

### Status Codes to Check
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 409: Conflict
- 500: Server Error

---

Last Updated: 2024-01-15
