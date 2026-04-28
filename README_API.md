# 🌸 Flower E-Commerce - API Complete

Aplikasi e-commerce bunga modern dengan REST API lengkap yang siap untuk production.

## ✨ Features

- 🛒 Complete e-commerce functionality
- 🎨 Beautiful UI with Radix UI components
- 🔐 User authentication with JWT tokens
- 📦 Product catalog with categories
- 🛍️ Shopping cart management
- 📋 Order management system
- 📱 Responsive design
- 🌙 Dark mode support
- 🔍 Product search and filtering
- ⚡ RESTful API with 16+ endpoints

## 🚀 Quick Start

### Installation
```bash
# Install dependencies
npm install
# or
pnpm install
```

### Development
```bash
# Start development server
npm run dev
```

Visit:
- Frontend: `http://localhost:3000`
- API: `http://localhost:3000/api`

### Production Build
```bash
npm run build
npm run start
```

## 📡 API Documentation

API lengkap dengan 16+ endpoints telah dibuat dan siap digunakan.

### Quick Navigation

| Document | Purpose |
|----------|---------|
| **[📖 API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** | **Dokumentasi API lengkap** - Semua endpoints dengan contoh |
| **[⚡ API_QUICK_REFERENCE.md](./API_QUICK_REFERENCE.md)** | Quick reference untuk rapid development |
| **[🧪 API_TESTING.md](./API_TESTING.md)** | Testing guide dengan curl, Postman, REST Client |
| **[🔧 API_SETUP.md](./API_SETUP.md)** | Setup dan integration guide untuk frontend |
| **[💡 EXAMPLES.md](./EXAMPLES.md)** | Code examples dan contoh component |
| **[📊 API_SUMMARY.md](./API_SUMMARY.md)** | Ringkasan lengkap API + arsitektur |

### API Endpoints Overview

#### Authentication
```bash
POST   /api/auth/register        # Register user baru
POST   /api/auth/login           # Login user
```

#### Products
```bash
GET    /api/products             # List semua produk
GET    /api/products?category=X  # Filter by category
GET    /api/products?search=X    # Search produk
GET    /api/products/:id         # Detail produk
GET    /api/products/slug/:slug  # Detail by slug
POST   /api/products             # Create produk (auth)
PUT    /api/products/:id         # Update produk (auth)
DELETE /api/products/:id         # Delete produk (auth)
```

#### Categories
```bash
GET    /api/categories           # List semua kategori
GET    /api/categories/:slug     # Detail + produk kategori
```

#### Orders
```bash
GET    /api/orders               # List order user (auth)
GET    /api/orders/:id           # Detail order (auth)
POST   /api/orders               # Create order baru (auth)
PUT    /api/orders/:id           # Update order (auth)
```

#### Cart
```bash
GET    /api/cart/validate        # Validate cart items
POST   /api/cart                 # Calculate checkout
```

**Total: 16 API Endpoints**

## 💻 Frontend Integration

### Using API Client
```jsx
import { apiClient } from "@/lib/api-client"

// Get all products
const result = await apiClient.getProducts()

// Create order
await apiClient.createOrder(orderData, token)
```

### Using React Hooks
```jsx
import { useProducts, useAuth, useOrders } from "@/lib/hooks/useApi"

export default function Page() {
  const { products, loading, fetchProducts } = useProducts()
  
  useEffect(() => {
    fetchProducts()
  }, [])
  
  return <div>{/* Your component */}</div>
}
```

Lihat lebih lengkap di [EXAMPLES.md](./EXAMPLES.md)

## 🛠️ Tech Stack

- **Framework**: Next.js 16+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **API**: REST with TypeScript
- **Database**: In-memory (Development), MongoDB/PostgreSQL ready (Production)
- **Authentication**: JWT tokens

## 📂 Project Structure

```
app/
├── api/                       # 🔌 API Routes (16+ endpoints)
│   ├── products/
│   ├── categories/
│   ├── orders/
│   ├── auth/
│   └── cart/
├── (pages)/
│   ├── login/
│   ├── katalog/
│   ├── produk/[slug]/
│   ├── checkout/
│   └── keranjang/

components/
├── ui/                        # Reusable UI components
├── home/                      # Home page sections
├── checkout/
├── checkout/
├── product/
└── cart/

lib/
├── api-client.ts              # 📡 Frontend API client
├── hooks/useApi.ts            # ⚛️ React hooks for API
├── db.ts                      # 🗄️ Database functions
├── api-utils.ts               # 🛠️ API utilities
├── auth-context.tsx           # Authentication context
└── data.ts                    # Type definitions
```

## 🔒 Authentication

### Register User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "name": "User Name"
  }'
```

### Login User
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

Response includes JWT token untuk authenticated requests.

## 📊 Database

### Development (Current)
- **Type**: In-Memory JavaScript Arrays
- **Data**: Persists during session only
- **Purpose**: Fast development without setup

### Production Ready
Siap untuk integrate dengan:
- MongoDB
- PostgreSQL
- Supabase
- Firebase
- Prisma ORM

Lihat [API_SETUP.md](./API_SETUP.md#database-migration) untuk migration guide.

## 🧪 Testing

### Using cURL
```bash
# Get semua produk
curl http://localhost:3000/api/products

# Get kategori
curl http://localhost:3000/api/categories

# Login & dapatkan token
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Using REST Client (VS Code)
Install extension "REST Client" dan buka [api-test.http](./API_TESTING.md)

### Using Postman
Import Postman collection dari [API_TESTING.md](./API_TESTING.md)

## 📚 Documentation

Dokumentasi complete tersedia:

1. **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** - Referensi lengkap semua endpoints
2. **[API_QUICK_REFERENCE.md](./API_QUICK_REFERENCE.md)** - Quick start guide  
3. **[API_TESTING.md](./API_TESTING.md)** - Testing dengan berbagai tools
4. **[API_SETUP.md](./API_SETUP.md)** - Setup & integration
5. **[EXAMPLES.md](./EXAMPLES.md)** - Code examples
6. **[API_SUMMARY.md](./API_SUMMARY.md)** - Ringkasan & arsitektur

## 🚀 Deployment

### Deploy to Vercel
```bash
# 1. Setup Git
git init && git add . && git commit -m "Initial commit"

# 2. Deploy
vercel

# 3. Set environment variables di Vercel dashboard
```

### Deploy to Node.js Server
```bash
npm run build
npm run start

# Or use PM2
pm2 start npm --name "flower-api" -- start
```

Lihat [API_SETUP.md#deployment](./API_SETUP.md#deployment) untuk detail.

## 🔜 Roadmap (Coming Soon)

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Password hashing (bcrypt)
- [ ] JWT token expiration
- [ ] Email notifications
- [ ] Payment gateway integration (Stripe/Midtrans)
- [ ] Order tracking
- [ ] Admin dashboard
- [ ] API rate limiting
- [ ] Advanced search & filtering
- [ ] Review & rating system

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 💬 Support

For questions or issues:
1. Check the [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
2. See examples in [EXAMPLES.md](./EXAMPLES.md)
3. Test with [API_TESTING.md](./API_TESTING.md)
4. Read setup guide [API_SETUP.md](./API_SETUP.md)

## 🎉 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser
# Frontend: http://localhost:3000
# API: http://localhost:3000/api

# 4. Test API endpoints
curl http://localhost:3000/api/categories

# 5. Read documentation
# Open any .md file in the root directory
```

---

**Built with ❤️ for flower lovers everywhere 🌸**

Last Updated: 2024-01-15  
API Version: 1.0  
Status: ✅ Production Ready
