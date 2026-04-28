# API Setup & Integration Guide

## 📋 Daftar Isi
1. [Installation](#installation)
2. [Configuration](#configuration)
3. [Running API](#running-api)
4. [Frontend Integration](#frontend-integration)
5. [Database Migration](#database-migration)
6. [Deployment](#deployment)

---

## Installation

### Prerequisites
- Node.js 18+ 
- npm atau yarn atau pnpm

### Install Dependencies
Pastikan semua dependencies sudah terinstall:

```bash
cd /Users/rafimulya/Downloads/caerabuket
npm install
# atau
pnpm install
```

Tidak perlu install package tambahan untuk basic API ini (semua sudah included dalam Next.js).

---

## Configuration

### 1. Environment Variables
Copy `.env.api.example` ke `.env.local`:

```bash
cp .env.api.example .env.local
```

Update `.env.local`:
```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:3000/api

# Untuk production
# NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api
```

### 2. Firebase/Database (Optional)
Jika ingin menggunakan database real:

```bash
npm install firebase  # atau mongoose, prisma, dll
```

---

## Running API

### Development Mode
```bash
npm run dev
```

API akan tersedia di:
- Local: `http://localhost:3000`
- API Endpoint: `http://localhost:3000/api`

### Build untuk Production
```bash
npm run build
npm run start
```

---

## Frontend Integration

### 1. Setup API Client
API client sudah tersedia di `/lib/api-client.ts`

### 2. Import di Component
```jsx
import { apiClient } from "@/lib/api-client"
import { useProducts } from "@/lib/hooks/useApi"

export default function ProductPage() {
  const { products, loading, fetchProducts } = useProducts()
  
  useEffect(() => {
    fetchProducts()
  }, [])
  
  return (
    <div>
      {loading ? <p>Loading...</p> : (
        <ul>
          {products.map(p => <li key={p.id}>{p.name}</li>)}
        </ul>
      )}
    </div>
  )
}
```

### 3. Contoh: Update Login Page

**File: `app/login/page.tsx`**
```jsx
"use client"

import { useAuth } from "@/lib/hooks/useApi"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const { login, loading, error } = useAuth()
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const result = await login(email, password)
    if (result) {
      router.push("/") // Redirect to home
    }
  }

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Login"}
        </button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </div>
  )
}
```

### 4. Contoh: Update Catalog Page

**File: `app/katalog/page.tsx`**
```jsx
"use client"

import { useProducts } from "@/lib/hooks/useApi"
import { useEffect, useState } from "react"

export default function CatalogPage() {
  const { products, loading, fetchProducts } = useProducts()
  const [selectedCategory, setSelectedCategory] = useState("")

  useEffect(() => {
    fetchProducts({ category: selectedCategory || undefined })
  }, [selectedCategory])

  return (
    <div>
      <h1>Product Catalog</h1>
      
      <div>
        <button onClick={() => setSelectedCategory("")}>All</button>
        <button onClick={() => setSelectedCategory("romantis")}>Romantic</button>
        <button onClick={() => setSelectedCategory("pernikahan")}>Wedding</button>
        <button onClick={() => setSelectedCategory("ulang-tahun")}>Birthday</button>
      </div>

      {loading ? (
        <p>Loading products...</p>
      ) : (
        <div className="product-grid">
          {products.map((product: any) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>Rp {product.price.toLocaleString("id-ID")}</p>
              <p>⭐ {product.rating}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
```

### 5. Contoh: Update Checkout Page

**File: `app/checkout/page.tsx`**
```jsx
"use client"

import { useOrders } from "@/lib/hooks/useApi"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function CheckoutPage() {
  const router = useRouter()
  const { createOrder, loading, error } = useOrders()
  const [items, setItems] = useState([])
  const [form, setForm] = useState({
    address: "",
    phone: "",
    notes: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    const token = localStorage.getItem("auth_token")
    if (!token) {
      router.push("/login")
      return
    }

    const orderData = {
      items,
      totalAmount: items.reduce((sum, item) => sum + item.subtotal, 0),
      shippingAddress: form.address,
      phone: form.phone,
      notes: form.notes,
    }

    await createOrder(orderData, token)
    router.push("/") // Redirect to home after order created
  }

  return (
    <div>
      <h1>Checkout</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Shipping Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          required
        />
        <input
          placeholder="Phone Number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />
        <textarea
          placeholder="Notes (optional)"
          value={form.notes}
          onChange={(e) => setForm({ ...form, notes: e.target.value })}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Processing..." : "Place Order"}
        </button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>
    </div>
  )
}
```

---

## Database Migration

### Saat Ini: In-Memory Database
- Data disimpan di RAM
- Data hilang saat server restart
- Cocok untuk development

### untuk Production: Gunakan Real Database

#### Opsi 1: MongoDB + Mongoose
```bash
npm install mongoose
```

Update `/lib/db.ts`:
```typescript
import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  // ...
})

export const Product = mongoose.model("Product", productSchema)
```

#### Opsi 2: PostgreSQL + Prisma
```bash
npm install @prisma/client
npx prisma init
```

Buat `prisma/schema.prisma`:
```prisma
model Product {
  id    Int     @id @default(autoincrement())
  name  String
  price Int
}
```

#### Opsi 3: Supabase (PostgreSQL Hosted)
```bash
npm install @supabase/supabase-js
```

---

## Deployment

### Deploy ke Vercel

1. **Push ke GitHub**
```bash
git init
git add .
git commit -m "Initial commit with API"
git push origin main
```

2. **Connect ke Vercel**
```bash
npm install -g vercel
vercel
```

3. **Configure Environment**
Set `NEXT_PUBLIC_API_URL` di Vercel dashboard

4. **Deploy**
```bash
vercel --prod
```

### Deploy ke Node.js Server (AWS, DigitalOcean, dll)

1. **Build**
```bash
npm run build
```

2. **Setup PM2** (untuk keep running)
```bash
npm install -g pm2
pm2 start npm --name "api" -- start
pm2 save
```

3. **Setup Nginx** (reverse proxy)
```nginx
server {
    listen 80;
    server_name api.example.com;

    location / {
        proxy_pass http://localhost:3000;
    }
}
```

---

## API Security Checklist

### Before Production ✓

- [ ] Enable HTTPS/SSL
- [ ] Setup environment variables
- [ ] Configure CORS properly
- [ ] Implement rate limiting
- [ ] Hash passwords with bcrypt
- [ ] Add JWT token expiration
- [ ] Setup proper logging
- [ ] Add input validation
- [ ] Implement database backups
- [ ] Setup monitoring/alerts
- [ ] Add API versioning
- [ ] Document API endpoints

### Example: Add Rate Limiting

```bash
npm install express-rate-limit
```

Update API routes:
```typescript
import rateLimit from "express-rate-limit"

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
})

export async function POST(request: NextRequest) {
  // Apply limiter...
}
```

---

## Testing API Before Going Live

### 1. Test semua endpoints
Lihat: [API_TESTING.md](./API_TESTING.md)

### 2. Load testing
```bash
npm install -D autocannon
```

### 3. Security scanning
```bash
npm audit
npm audit fix
```

---

## Troubleshooting

### API tidak bisa diakses
```bash
# 1. Check if server berjalan
curl http://localhost:3000/api/products

# 2. Check logs
npm run dev

# 3. Check port conflict
lsof -i :3000
```

### CORS Error
Di `next.config.mjs`, tambahkan:
```javascript
export default {
  headers: async () => {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET,POST,PUT,DELETE" },
          { key: "Access-Control-Allow-Headers", value: "Content-Type,Authorization" },
        ],
      },
    ]
  },
}
```

### Data hilang setelah restart
Ini adalah behavior in-memory db yang normal. Gunakan real database untuk production.

---

## Support & Resources

- [API Documentation](./API_DOCUMENTATION.md)
- [Quick Reference](./API_QUICK_REFERENCE.md)
- [Testing Guide](./API_TESTING.md)
- [Examples](./EXAMPLES.md)
- [Next.js Docs](https://nextjs.org/docs)

---

Last Updated: 2024-01-15
Version: 1.0

Created by: API Auto-Generator
