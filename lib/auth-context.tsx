'use client'

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { apiClient } from './api-client'

export interface User {
  id: string
  email: string
  name: string
  image?: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  tokens: {
    access: string | null
    refresh: string | null
  } | null
  login: (user: User, tokens: { access: string; refresh: string }) => void
  logout: () => void
  refreshAccessToken: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [tokens, setTokens] = useState<{ access: string; refresh: string } | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Load stored auth data on mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('user')
      const savedTokens = localStorage.getItem('tokens')
      
      if (savedUser && savedTokens) {
        const parsedUser = JSON.parse(savedUser)
        const parsedTokens = JSON.parse(savedTokens)
        setUser(parsedUser)
        setTokens(parsedTokens)
      }
    } catch (error) {
      console.error('Failed to load auth data:', error)
      localStorage.removeItem('user')
      localStorage.removeItem('tokens')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const login = (userData: User, loginTokens: { access: string; refresh: string }) => {
    setUser(userData)
    setTokens(loginTokens)
    localStorage.setItem('user', JSON.stringify(userData))
    localStorage.setItem('tokens', JSON.stringify(loginTokens))
  }

  const logout = () => {
    setUser(null)
    setTokens(null)
    localStorage.removeItem('user')
    localStorage.removeItem('tokens')
  }

  const refreshAccessToken = async () => {
    if (!tokens?.refresh) {
      logout()
      throw new Error('No refresh token available')
    }

    try {
      const result = await apiClient.refreshToken(tokens.refresh)
      if (result.access) {
        const newTokens = { ...tokens, access: result.access }
        setTokens(newTokens)
        localStorage.setItem('tokens', JSON.stringify(newTokens))
      }
    } catch (error) {
      console.error('Failed to refresh token:', error)
      logout()
      throw error
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user && !!tokens,
        isLoading,
        tokens,
        login,
        logout,
        refreshAccessToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
