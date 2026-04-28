import { useEffect, useState, useCallback } from 'react'
import { useAuth } from '@/lib/auth-context'
import { apiClient } from '@/lib/api-client'

export interface UserProfileData {
  id: string
  email: string
  name: string
  created_at?: string
}

interface UseUserProfileReturn {
  profile: UserProfileData | null
  isLoading: boolean
  error: string | null
  refetch: () => Promise<void>
  isAuthenticated: boolean
}

/**
 * Hook untuk fetch dan manage user profile data
 * Otomatis fetch ketika user sudah login
 */
export function useUserProfile(): UseUserProfileReturn {
  const { tokens, isAuthenticated } = useAuth()
  const [profile, setProfile] = useState<UserProfileData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchProfile = useCallback(async () => {
    if (!isAuthenticated || !tokens?.access) {
      setProfile(null)
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const data = await apiClient.getProfile(tokens.access)
      setProfile(data)
    } catch (err: any) {
      console.error('Failed to fetch user profile:', err)
      setError(err.message || 'Gagal mengambil profil pengguna')
    } finally {
      setIsLoading(false)
    }
  }, [isAuthenticated, tokens])

  // Auto-fetch profile when authentication changes
  useEffect(() => {
    if (isAuthenticated) {
      fetchProfile()
    } else {
      setProfile(null)
    }
  }, [isAuthenticated, fetchProfile])

  return {
    profile,
    isLoading,
    error,
    refetch: fetchProfile,
    isAuthenticated,
  }
}
