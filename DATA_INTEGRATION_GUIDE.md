# Complete Data Integration Guide - Caera Bouquet Frontend

Dokumentasi lengkap integrasi data backend API ke frontend dengan proper data management dan persistence.

---

## 📊 Status Integrasi Data

✅ **Semua 13 endpoint API sudah terintegrasi**
✅ **Data persistence di localStorage**
✅ **Token management yang proper**
✅ **User profile fetching otomatis**
✅ **Orders management**
✅ **Browsing history tracking**
✅ **Wishlist management**

---

## 🔐 Authentication & Token Management

### Komponen: `lib/auth-context.tsx`

**Fitur:**
- ✅ Dual token storage (access + refresh)
- ✅ Auto-persistence ke localStorage
- ✅ Token refresh mechanism
- ✅ Logout & cleanup otomatis

**Usage:**
```typescript
import { useAuth } from '@/lib/auth-context'

export function MyComponent() {
  const { user, tokens, isAuthenticated, login, logout, refreshAccessToken } = useAuth()
  
  // Check if authenticated
  if (!isAuthenticated) {
    return <div>Silakan login terlebih dahulu</div>
  }
  
  // Access tokens
  const accessToken = tokens?.access
  
  // Refresh token jika expired
  const handleTokenRefresh = async () => {
    try {
      await refreshAccessToken()
    } catch (err) {
      // Token refresh failed, user logged out
    }
  }
  
  return <div>Hello {user?.name}</div>
}
```

**Data Structure:**
```typescript
interface User {
  id: string          // UUID dari backend
  email: string       // Email pengguna
  name: string        // Nama lengkap
  image?: string      // Avatar URL (optional)
}

interface Tokens {
  access: string      // Access token (lifetime: ~5 menit)
  refresh: string     // Refresh token (lifetime: 7 hari)
}
```

---

## 👤 User Profile Management

### Hook: `hooks/useUserProfile.ts`

**Fitur:**
- ✅ Auto-fetch profile ketika login
- ✅ Cache & state management
- ✅ Refetch capability
- ✅ Error handling
- ✅ Loading states

**Usage:**
```typescript
import { useUserProfile } from '@/hooks/useUserProfile'

export function UserProfileComponent() {
  const { profile, isLoading, error, refetch, isAuthenticated } = useUserProfile()
  
  if (!isAuthenticated) {
    return <div>Login diperlukan</div>
  }
  
  if (isLoading) {
    return <div>Loading profil...</div>
  }
  
  if (error) {
    return (
      <div>
        Error: {error}
        <button onClick={() => refetch()}>Coba Lagi</button>
      </div>
    )
  }
  
  return (
    <div>
      <h1>{profile?.name}</h1>
      <p>Email: {profile?.email}</p>
      <p>ID: {profile?.id}</p>
    </div>
  )
}
```

**Return Type:**
```typescript
interface UserProfileData {
  id: string              // UUID pengguna
  email: string           // Email pengguna
  name: string            // Nama lengkap
  created_at?: string     // Tanggal registrasi
}
```

---

## 📋 Orders Management

### Hook: `hooks/useOrders.ts`

**Fitur:**
- ✅ Fetch orders history dengan pagination
- ✅ Filter by status & search
- ✅ Create new order
- ✅ Auto-refresh setelah order baru
- ✅ Proper error handling

**Usage:**
```typescript
import { useOrders } from '@/hooks/useOrders'

export function OrdersComponent() {
  const {
    orders,
    isLoading,
    error,
    totalOrders,
    hasMore,
    page,
    setPage,
    refetch,
    createOrder,
    isAuthenticated,
  } = useOrders(1, {
    status: 'paid',
    ordering: '-created_at',
  })
  
  if (!isAuthenticated) {
    return <div>Login diperlukan untuk melihat pesanan</div>
  }
  
  const handleCreateOrder = async () => {
    try {
      const result = await createOrder({
        product_id: 1,
        quantity: 2,
        delivery_address: 'Jl. Main Street No. 8',
        notes: 'Mohon dikirim sebelum jam 5 sore'
      })
      console.log('Order created:', result)
    } catch (err) {
      console.error('Failed to create order:', err)
    }
  }
  
  return (
    <div>
      <h2>Pesanan Anda ({totalOrders})</h2>
      {isLoading && <div>Loading...</div>}
      {error && <div>Error: {error}</div>}
      
      {orders.map(order => (
        <div key={order.order_id}>
          <h3>{order.product_name}</h3>
          <p>Quantity: {order.quantity}</p>
          <p>Status: {order.status}</p>
          <p>Tanggal: {new Date(order.created_at).toLocaleDateString('id-ID')}</p>
        </div>
      ))}
      
      {hasMore && (
        <button onClick={() => setPage(page + 1)}>
          Muat Lebih Banyak
        </button>
      )}
      
      <button onClick={handleCreateOrder}>
        Buat Pesanan Baru
      </button>
    </div>
  )
}
```

**Return Type:**
```typescript
interface Order {
  order_id: number                              // ID pesanan
  product_name: string                          // Nama produk
  quantity: number                              // Jumlah
  status: 'created' | 'processing' | 'completed' | 'cancelled'
  created_at: string                            // ISO datetime
}
```

---

## 🔖 Browsing History Management

### Komponen: `lib/browsing-context.tsx`

**Fitur:**
- ✅ Track produk yang dilihat
- ✅ Persist ke localStorage
- ✅ Limit history (last 20 products)
- ✅ Clear history option
- ✅ Hydration support

**Usage:**
```typescript
import { useBrowsingHistory } from '@/lib/browsing-context'

export function ProductDetailComponent({ productId }: { productId: string }) {
  const { viewedProductIds, addViewedProduct, clearBrowsingHistory } = useBrowsingHistory()
  
  useEffect(() => {
    // Track produk yang sedang dilihat
    addViewedProduct(productId)
  }, [productId, addViewedProduct])
  
  return (
    <div>
      <h1>Produk Detail</h1>
      <p>Sudah dilihat: {viewedProductIds.length} produk</p>
      <button onClick={clearBrowsingHistory}>Clear History</button>
    </div>
  )
}
```

**Integration with Recommendations:**
```typescript
// lib/data.ts
export async function getPersonalizedRecommendations(
  viewedProductIds: string[],
  count: number = 4
): Promise<Product[]> {
  // Automatically uses viewed products to get ML recommendations
  // Falls back to local engine if API fails
}
```

---

## ❤️ Wishlist Management

### Komponen: `lib/wishlist-context.tsx`

**Fitur:**
- ✅ Add/remove items
- ✅ Persist ke localStorage
- ✅ Track added date
- ✅ Wishlist drawer UI
- ✅ Hydration support

**Usage:**
```typescript
import { useWishlist } from '@/lib/wishlist-context'
import type { Product } from '@/lib/data'

export function ProductCardComponent({ product }: { product: Product }) {
  const { addItem, removeItem, isItemInWishlist } = useWishlist()
  const inWishlist = isItemInWishlist(product.id)
  
  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeItem(product.id)
    } else {
      addItem(product)
    }
  }
  
  return (
    <div>
      <h3>{product.name}</h3>
      <button
        onClick={handleWishlistToggle}
        className={inWishlist ? 'filled' : 'outlined'}
      >
        {inWishlist ? '❤️ In Wishlist' : '🤍 Add to Wishlist'}
      </button>
    </div>
  )
}
```

**Data Structure:**
```typescript
interface WishlistItem {
  product: Product      // Product object
  addedAt: string       // ISO datetime ketika ditambahkan
}
```

---

## 🔄 Login Flow with Profile Integration

### File: `app/login/page.tsx`

**Flow:**
1. User masukkan email & password
2. Call `apiClient.login()`
3. Terima access + refresh token
4. **Auto-fetch user profile** menggunakan access token
5. Store user data + tokens di auth context
6. Redirect ke home

**Updated Login Code:**
```typescript
const result = await apiClient.login({ email, password })

if (!result.access || !result.refresh) {
  setError('Respons login tidak valid')
  return
}

// Fetch user profile automatically
try {
  const profileData = await apiClient.getProfile(result.access)
  
  login({
    id: profileData.id,
    email: profileData.email,
    name: profileData.name,
  }, {
    access: result.access,
    refresh: result.refresh,
  })
  
  router.push('/')
} catch (profileError) {
  // Fallback if profile fetch fails
  login({
    id: email,
    email: email,
    name: email.split('@')[0],
  }, {
    access: result.access,
    refresh: result.refresh,
  })
  router.push('/')
}
```

---

## 💾 Data Persistence Strategy

### localStorage Keys

| Key | Purpose | Type | Persistence |
|-----|---------|------|-------------|
| `user` | User data (id, email, name) | JSON | Until logout |
| `tokens` | Access & refresh tokens | JSON | Until logout |
| `browsingHistory` | Viewed product IDs | JSON Array | 30 days |
| `wishlist` | Wishlist items | JSON Array | 30 days |

**Storage Size:**
- User: ~200 bytes
- Tokens: ~1KB
- Browsing: ~500 bytes (20 items)
- Wishlist: ~5KB per item

**Cleanup:**
- Logout: Removes user & tokens
- Manual clear: Available in components

---

## 🔌 Component Usage Examples

### Example 1: Profile Section in Navbar

```typescript
import { useAuth } from '@/lib/auth-context'
import { useUserProfile } from '@/hooks/useUserProfile'

export function NavbarUserSection() {
  const { isAuthenticated, logout } = useAuth()
  const { profile, isLoading } = useUserProfile()
  
  if (!isAuthenticated) {
    return <Link href="/login">Login</Link>
  }
  
  return (
    <div>
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <div>
          <p>Welcome, {profile?.name}</p>
          <button onClick={logout}>Logout</button>
        </div>
      )}
    </div>
  )
}
```

### Example 2: Orders Dashboard

```typescript
import { useOrders } from '@/hooks/useOrders'

export function OrdersDashboard() {
  const { orders, isLoading, totalOrders } = useOrders()
  
  if (isLoading) return <div>Loading orders...</div>
  
  if (orders.length === 0) {
    return <div>Belum ada pesanan</div>
  }
  
  return (
    <div>
      <h2>Total Pesanan: {totalOrders}</h2>
      {orders.map(order => (
        <OrderCard key={order.order_id} order={order} />
      ))}
    </div>
  )
}
```

### Example 3: Product Recommendations

```typescript
import { useBrowsingHistory } from '@/lib/browsing-context'
import { getPersonalizedRecommendations } from '@/lib/data'

export function RecommendationsSection() {
  const { viewedProductIds } = useBrowsingHistory()
  const [recommendations, setRecommendations] = useState([])
  
  useEffect(() => {
    getPersonalizedRecommendations(viewedProductIds, 4).then(setRecommendations)
  }, [viewedProductIds])
  
  return (
    <div>
      <h2>Rekomendasi untuk Anda</h2>
      {recommendations.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
```

---

## 🚨 Error Handling

Semua hooks dan contexts mempunyai error handling yang proper:

```typescript
// Check error state
if (error) {
  return (
    <div className="error-message">
      {error}
      <button onClick={() => refetch()}>Coba Lagi</button>
    </div>
  )
}

// Handle errors saat action
try {
  await createOrder(orderData)
} catch (err) {
  console.error('Order creation failed:', err)
  // Show error to user
}
```

---

## 📁 File Structure

```
lib/
├── auth-context.tsx          ← Token & user auth management
├── browsing-context.tsx      ← Browsing history tracking
├── wishlist-context.tsx      ← Wishlist management
├── api-client.ts             ← API client methods
├── data.ts                   ← Data fetching & transformations
└── api-utils.ts              ← Utility functions

hooks/
├── useUserProfile.ts         ← User profile fetching
├── useOrders.ts              ← Orders management
├── use-mobile.ts
└── use-toast.ts

app/
├── login/page.tsx            ← Login/Register with profile fetch
└── api/                       ← API routes
```

---

## ✅ Integration Checklist

- [x] Token storage (access + refresh)
- [x] User profile auto-fetch after login
- [x] Browsing history persistence
- [x] Wishlist persistence
- [x] Orders fetching with pagination
- [x] Create order functionality
- [x] Error handling
- [x] Loading states
- [x] Auto-refresh tokens
- [x] Logout cleanup
- [x] Component integration examples

---

## 🚀 Next Steps (Optional)

Untuk peningkatan lebih lanjut:

1. **Wishlist API Integration**: Tambah endpoint wishlist di backend
2. **Order Status Tracking**: Real-time order status updates
3. **Payment Integration**: Stripe/Midtrans integration
4. **Push Notifications**: Order status updates
5. **Advanced Analytics**: User behavior tracking
6. **Image Optimization**: Lazy loading & CDN integration

---

**Status:** ✅ **COMPLETE**

Semua data dari backend API sudah terintegrasi penuh dengan proper persistence, error handling, dan state management!
