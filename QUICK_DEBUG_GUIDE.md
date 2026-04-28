# 🔍 Quick Debugging Steps untuk "Failed to Fetch"

## Step 1: Check Browser Console

1. Buka browser DevTools (`F12` atau `Cmd+Option+I`)
2. Go to **Console** tab
3. Coba login lagi
4. **Screenshot atau copy** error message yang muncul
5. Share dengan saya!

---

## Step 2: Check Network Tab

1. Buka **Network** tab di DevTools
2. Clear semua requests (`Ctrl+L` atau `Cmd+K`)
3. Coba login
4. Cari request ke `api.caerabouquet.shop` atau `auth/login`
5. Check:
   - **Status Code** (200, 404, 403, 500, etc)
   - **Response** (apa yang API return)
   - **Headers** (CORS headers ada tidak)

---

## Step 3: Test API Health

Copy-paste di browser console:

```javascript
// Test apakah API accessible
fetch('https://api.caerabouquet.shop/api/health/')
  .then(r => r.json())
  .then(d => console.log('✅ API OK:', d))
  .catch(e => console.log('❌ API Error:', e.message))
```

**Expected result:**
- ✅ API OK: { status: "ok", timestamp: "..." }
- ❌ API Error: Failed to fetch (CORS atau API offline)

---

## Step 4: Run Full API Tests

1. Go ke browser console
2. Import dan run test:

```javascript
// Copy-paste ini di console:
import { runAllTests } from 'https://localhost:3000/api-test.ts'
runAllTests('test@example.com', 'password123')
```

Atau import di component:

```typescript
import { testApiConnection, testLoginEndpoint } from '@/lib/api-test'

// Di component
useEffect(() => {
  testApiConnection()
}, [])
```

---

## Diagnosis Guide

### Scenario 1: "CORS policy" Error
```
❌ CORS policy: No 'Access-Control-Allow-Origin' header
```
**Fix:** Backend perlu enable CORS

### Scenario 2: "Failed to fetch" (Network)
```
❌ Failed to fetch
```
**Fix:** 
- Backend offline?
- URL salah?
- Firewall blocking?

### Scenario 3: "404 Not Found"
```
❌ 404 Not Found
```
**Fix:** Endpoint URL salah atau tidak ada di backend

### Scenario 4: "500 Internal Server Error"
```
❌ 500 Internal Server Error
```
**Fix:** Backend error, check backend logs

### Scenario 5: Login Works ✅
```
✅ {access: "token...", refresh: "token..."}
```
Selamat! API working!

---

## ✅ Checklist

Sebelum report issue, verify:

- [ ] Tried hardrefresh (`Cmd+Shift+R` atau `Ctrl+Shift+F5`)?
- [ ] Cleared browser cache?
- [ ] Checked console errors?
- [ ] Checked network tab?
- [ ] Tested health endpoint?
- [ ] Backend API running?
- [ ] API URL correct di .env?

---

## 📋 Info to Share When Reporting

Please include:

1. **Exact error message** dari console
2. **Screenshot** dari network tab
3. **API URL** yang dipakai
4. **Backend status** (running/offline)
5. **Environment** (localhost/production)

---

## 🔧 Current Improvements

Saya sudah improve:
- ✅ Better error handling di api-client.ts
- ✅ console.error di login page untuk debugging
- ✅ Network error detection
- ✅ CORS error messages

Error message sekarang akan lebih detail!

---

**Coba debugging steps di atas dan let me know apa error message-nya!** 🚀
