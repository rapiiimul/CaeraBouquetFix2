'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/lib/auth-context'
import { Flower2 } from 'lucide-react'
import { apiClient } from '@/lib/api-client'

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const resetMessages = () => {
    setError('')
    setSuccessMessage('')
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    resetMessages()

    try {
      if (!email || !email.includes('@')) {
        setError('Silakan masukkan email yang valid')
        return
      }

      if (!password || password.length < 6) {
        setError('Kata sandi harus berisi minimal 6 karakter')
        return
      }

      if (mode === 'register') {
        if (!name || name.trim().length < 2) {
          setError('Nama lengkap minimal 2 karakter')
          return
        }

        if (password !== confirmPassword) {
          setError('Password dan konfirmasi password harus sama')
          return
        }

        try {
          const result = await apiClient.register({ email, password, name })
          setSuccessMessage(
            'Akun berhasil dibuat. Silakan cek email Anda untuk verifikasi.'
          )
          setPassword('')
          setConfirmPassword('')
          setEmail('')
          setName('')
          return
        } catch (err: any) {
          setError(err.message || 'Gagal mendaftar. Silakan coba lagi.')
          return
        }
      }

      try {
        const result = await apiClient.login({ email, password })
        
        // API returns { access: string, refresh: string }
        if (!result.access || !result.refresh) {
          setError('Respons login tidak valid')
          return
        }

        // Fetch user profile using the access token
        try {
          const profileData = await apiClient.getProfile(result.access)
          
          // Login with complete user data from API
          login({
            id: profileData.id || email,
            email: profileData.email,
            name: profileData.name,
          }, {
            access: result.access,
            refresh: result.refresh,
          })
          
          router.push('/')
        } catch (profileError: any) {
          console.error('Failed to fetch profile:', profileError)
          // Still login even if profile fetch fails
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
      } catch (err: any) {
        console.error('Login error:', err)
        setError(err.message || 'Gagal login. Silakan coba lagi.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary/20 to-background px-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <Flower2 className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">CaeraBouquet</span>
          </Link>
        </div>

        <div className="bg-card rounded-2xl border border-border p-8 shadow-lg">
          <h1 className="text-2xl font-bold text-foreground mb-2 text-center">
            {mode === 'login' ? 'Masuk ke akun Anda' : 'Daftar akun baru'}
          </h1>
          <p className="text-muted-foreground text-center text-sm mb-8">
            {mode === 'login'
              ? 'Masuk menggunakan email dan password Anda.'
              : 'Buat akun baru dan verifikasi email Anda.'}
          </p>

          <div className="space-y-4">
            {error ? (
              <div className="p-3 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-sm">
                {error}
              </div>
            ) : null}

            {successMessage ? (
              <div className="p-3 bg-success/10 border border-success/30 rounded-lg text-success text-sm">
                {successMessage}
              </div>
            ) : null}

            {mode === 'register' ? (
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  Nama Lengkap
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Nama Anda"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isLoading}
                  className="h-11 rounded-lg"
                />
              </div>
            ) : null}

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="nama@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                className="h-11 rounded-lg"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                Password
              </label>
              <Input
                id="password"
                type="password"
                placeholder="Minimal 6 karakter"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                className="h-11 rounded-lg"
              />
            </div>

            {mode === 'register' ? (
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground mb-2">
                  Konfirmasi Password
                </label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Masukkan ulang password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  disabled={isLoading}
                  className="h-11 rounded-lg"
                />
              </div>
            ) : null}

            <Button
              onClick={handleSubmit}
              disabled={
                isLoading ||
                !email ||
                !password ||
                (mode === 'register' && (!name || !confirmPassword))
              }
              className="w-full h-11 rounded-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground transition-colors"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                  <span>{mode === 'login' ? 'Sedang masuk...' : 'Sedang daftar...'}</span>
                </div>
              ) : (
                <span>{mode === 'login' ? 'Masuk dengan Email' : 'Daftar dengan Email'}</span>
              )}
            </Button>
          </div>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            {mode === 'login' ? (
              <>
                Belum punya akun?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('register')
                    resetMessages()
                  }}
                  className="text-primary hover:underline font-medium transition-colors"
                >
                  Daftar sekarang
                </button>
              </>
            ) : (
              <>
                Sudah punya akun?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('login')
                    resetMessages()
                  }}
                  className="text-primary hover:underline font-medium transition-colors"
                >
                  Masuk di sini
                </button>
              </>
            )}
          </div>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  )
}
