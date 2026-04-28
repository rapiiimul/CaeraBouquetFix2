# Troubleshooting "Failed to Fetch" Error

## Masalah
Login page menunjukkan error "Failed to fetch" ketika mencoba login.

---

## Penyebab Umum

### 1. ❌ CORS Issue (Kemungkinan Besar)
**Gejala:** 
- Error "Failed to fetch" di browser
- Network tab menunjukkan error, bukan response
- No response dari API

**Solusi:**
Pastikan backend API sudah enable CORS untuk localhost:
```
# Backend Django settings.py harus punya:
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://localhost:3000/",
]

# atau untuk development
CORS_ALLOW_ALL_ORIGINS = True  # ⚠️ Hanya untuk development!
```

---

### 2. ❌ API URL Salah
**Gejala:**
- API endpoint tidak matching backend

**Cek:**
```bash
# File: .env
NEXT_PUBLIC_API_URL=https://api.caerabouquet.shop/api
```

Pastikan URL match dengan backend API yang sedang jalan.

---

### 3. ❌ Backend API Offline
**Gejala:**
- Connection refused error
- Timeout

**Test:**
```bash
# Di terminal, test apakah API accessible
curl https://api.caerabouquet.shop/api/health/

# Atau buka di browser
https://api.caerabouquet.shop/api/health/
```

---

### 4. ❌ Network Error
**Gejala:**
- Intermittent errors
- Works sometimes, fails other times

**Cek:**
- Internet connection
- Firewall/proxy settings
- VPN blocking

---

## ✅ Solutions

### Solution 1: Enable CORS di Backend

**Django:**
```python
# settings.py

INSTALLED_APPS = [
    ...
    'corsheaders',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.common.CommonMiddleware',
    ...
]

# For Development
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://localhost:3001",
]

# Or for testing
CORS_ALLOW_ALL_ORIGINS = True  # ⚠️ Only for development!
```

---

### Solution 2: Use Local Development API

**Option A: Change .env to local backend**
```bash
# .env (development)
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

**Option B: Run both frontend & backend locally**
```bash
# Terminal 1: Backend (Django)
cd backend
python manage.py runserver 8000

# Terminal 2: Frontend (Next.js)
cd frontend
npm run dev  # localhost:3000
```

---

### Solution 3: Check Console for Details

Browser Console akan show lebih detail error:

1. Open DevTools (`F12` atau `Cmd+Option+I`)
2. Go to **Console** tab
3. Try login lagi
4. Check error message detailed

Kemungkinan error messages:
- `CORS policy: No 'Access-Control-Allow-Origin'` → Backend CORS tidak configured
- `Failed to fetch` → Network error atau backend offline
- `ERR_CONNECTION_REFUSED` → Backend tidak running
- `ERR_NETWORK` → Network issue

---

### Solution 4: Test API Endpoint Directly

Di browser atau Postman, test endpoint:

```bash
# Test health check
GET https://api.caerabouquet.shop/api/health/

# Test login (jika API support)
POST https://api.caerabouquet.shop/api/auth/login/
Headers:
  Content-Type: application/json
Body:
  {
    "email": "test@example.com",
    "password": "password123"
  }
```

---

## 🔍 Debug Checklist

- [ ] API URL di `.env` benar?
- [ ] Backend API running dan accessible?
- [ ] CORS enabled di backend?
- [ ] Browser console menunjukkan error apa?
- [ ] Network tab menunjukkan request detail?
- [ ] Internet connection stable?
- [ ] Firewall/proxy tidak blocking?

---

## 📝 Error Handling Improvements

Saya sudah improve error handling di:
- `lib/api-client.ts` - Better network error catching
- `app/login/page.tsx` - console.error untuk debugging

Sekarang error message akan lebih detail!

---

## ✨ Next Steps

1. **Check DevTools Console** untuk error detail
2. **Test API health** endpoint di browser
3. **Configure CORS** di backend jika needed
4. **Run backend locally** jika possible

---

## 📞 Informasi Debugging

Ketika report error, include:

1. **Exact error message** dari browser console
2. **Network tab** screenshot (Request & Response)
3. **API URL** yang digunakan (dari .env)
4. **Backend status** (running atau tidak?)
5. **Environment** (localhost atau deployed?)
