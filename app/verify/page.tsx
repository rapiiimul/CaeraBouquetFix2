'use client'

import { FormEvent, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

import { apiClient } from '@/lib/api-client'

export default function VerifyPage() {
  const router = useRouter()
  const [token, setToken] = useState('')
  const [status, setStatus] = useState<'idle' | 'verifying' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    const params = new URLSearchParams(window.location.search)
    const queryToken = params.get('token')
    if (queryToken) {
      setToken(queryToken)
      verifyToken(queryToken)
    }
  }, [])

  const verifyToken = async (submittedToken: string) => {
    setStatus('verifying')
    setMessage('')

    try {
      const result = await apiClient.verifyEmail(submittedToken)

      setStatus('success')
      setMessage(result.message || 'Email berhasil diverifikasi. Silakan masuk sekarang.')
    } catch (error: any) {
      setStatus('error')
      setMessage(error.message || 'Verifikasi gagal. Silakan coba lagi.')
    }
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!token) {
      setStatus('error')
      setMessage('Masukkan token verifikasi terlebih dahulu.')
      return
    }
    await verifyToken(token)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-secondary/20 to-background px-4">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-3xl border border-border p-8 shadow-xl">
          <h1 className="text-2xl font-bold text-foreground mb-3 text-center">Verifikasi Email</h1>
          <p className="text-muted-foreground text-center text-sm mb-8">
            Masukkan token verifikasi yang dikirim ke email Anda untuk menyelesaikan pendaftaran.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="token" className="block text-sm font-medium text-foreground mb-2">
                Token Verifikasi
              </label>
              <Input
                id="token"
                type="text"
                placeholder="Paste token verifikasi di sini"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                className="h-11 rounded-lg"
              />
            </div>

            {message ? (
              <div
                className={`p-3 rounded-lg text-sm ${
                  status === 'success'
                    ? 'bg-success/10 border border-success text-success'
                    : 'bg-destructive/10 border border-destructive text-destructive'
                }`}
              >
                {message}
              </div>
            ) : null}

            <Button type="submit" className="w-full h-11 rounded-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground transition-colors">
              {status === 'verifying' ? 'Memverifikasi...' : 'Verifikasi Email'}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>
              Sudah verifikasi?{' '}
              <button
                type="button"
                onClick={() => router.push('/login')}
                className="text-primary hover:underline font-medium"
              >
                Masuk sekarang
              </button>
            </p>
            <p className="mt-3">
              <Link href="/login" className="text-primary hover:underline font-medium">
                Kembali ke login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
