# 🚀 Quick Solutions untuk "Failed to Fetch"

## Solusi Tercepat

### ✅ Solusi 1: Gunakan .env.local untuk Development

Buat file `.env.local` (jangan commit):

```bash
# .env.local (development)
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

**Kemudian:**
1. Start backend Django di port 8000:
   ```bash
   python manage.py runserver 8000
   ```
2. Restart frontend:
   ```bash
   npm run dev
   ```

**Keuntungan:**
- ✅ Tidak perlu CORS configuration
- ✅ Local development lebih cepat
- ✅ Lebih mudah debugging

---

### ✅ Solusi 2: Gunakan Production API (Jika CORS Fixed)

Pastikan backend sudah enable CORS untuk localhost:

**Django settings.py:**
```python
INSTALLED_APPS = [
    ...
    'corsheaders',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',  # Harus paling atas!
    'django.middleware.common.CommonMiddleware',
    ...
]

# For development
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://localhost:3001",
]

# Atau untuk testing sementara
CORS_ALLOW_ALL_ORIGINS = True  # ⚠️ Hanya untuk dev!
```

**Kemudian:**
1. Restart backend Django
2. Restart frontend Next.js
3. Try login lagi

---

### ✅ Solusi 3: Gunakan Next.js API Routes sebagai Proxy

Create `app/api/proxy/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server'

const API_BASE = process.env.NEXT_PUBLIC_BACKEND_API_URL || 'https://api.caerabouquet.shop'

export async function POST(request: NextRequest) {
  const path = request.nextUrl.searchParams.get('path')
  
  if (!path) {
    return NextResponse.json({ error: 'Missing path' }, { status: 400 })
  }

  try {
    const body = await request.json()
    
    const response = await fetch(`${API_BASE}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    const data = await response.json()
    return NextResponse.json(data, { status: response.status })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}
```

**Update .env:**
```
NEXT_PUBLIC_API_URL=http://localhost:3000/api/proxy
NEXT_PUBLIC_BACKEND_API_URL=https://api.caerabouquet.shop/api
```

---

## 🎯 Recommended Setup untuk Development

### Option A: Local Backend (Recommended)

```bash
# Terminal 1: Backend
cd backend
python manage.py runserver 8000

# Terminal 2: Frontend  
cd frontend
npm run dev
```

**.env.local:**
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

**Keuntungan:**
- ✅ Fastest development
- ✅ No CORS issues
- ✅ Easy debugging
- ✅ Mock data testing

---

### Option B: Production API + CORS Fix

**Jika hanya punya production API:**

1. **Fix CORS di backend** (Django)
2. Use `.env` as-is (production URL)
3. Backend harus enable CORS headers

**.env:**
```
NEXT_PUBLIC_API_URL=https://api.caerabouquet.shop/api
```

---

### Option C: API Proxy (If CORS Can't Be Fixed)

Use Next.js API Routes as middleware proxy:

1. Create `app/api/proxy/route.ts`
2. Frontend → localhost:3000/api/proxy → backend
3. No CORS issues (server-to-server)

**.env:**
```
NEXT_PUBLIC_API_URL=http://localhost:3000/api/proxy
NEXT_PUBLIC_BACKEND_API_URL=https://api.caerabouquet.shop/api
```

---

## 🔍 Recommended First Steps

1. **Check error di console** (F12 → Console)
2. **Test health endpoint:**
   ```javascript
   fetch('https://api.caerabouquet.shop/api/health/')
     .then(r => r.json())
     .then(d => console.log(d))
     .catch(e => console.log('Error:', e.message))
   ```
3. **If CORS error:**
   - Setup local backend (Option A) - Fastest
   - Or fix CORS di backend (Option B)
   - Or use proxy (Option C) - Most flexible

---

## ⚡ Quick Setup Local Backend

```bash
# Clone/setup backend if not done
# Install dependencies
pip install -r requirements.txt

# Migrate database
python manage.py migrate

# Create superuser (optional)
python manage.py createsuperuser

# Run backend
python manage.py runserver 8000

# In another terminal, run frontend
npm run dev

# Now login should work at localhost:3000!
```

---

## 📝 What I've Fixed

✅ Better error handling in `lib/api-client.ts`
✅ Better logging in `app/login/page.tsx`
✅ Network error detection
✅ CORS error messages improved

Error messages will now be more detailed!

---

**Try one of the solutions above and let me know if it works!** 🚀
