"use client"

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react"

interface BrowsingContextType {
  viewedProductIds: string[]
  addViewedProduct: (productId: string) => void
  clearBrowsingHistory: () => void
}

const BrowsingContext = createContext<BrowsingContextType | undefined>(undefined)

const STORAGE_KEY = 'browsingHistory'

export function BrowsingProvider({ children }: { children: ReactNode }) {
  const [viewedProductIds, setViewedProductIds] = useState<string[]>([])
  const [isHydrated, setIsHydrated] = useState(false)

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        setViewedProductIds(JSON.parse(saved))
      }
    } catch (error) {
      console.error('Failed to load browsing history:', error)
    }
    setIsHydrated(true)
  }, [])

  // Persist to localStorage when viewedProductIds changes
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(viewedProductIds))
    }
  }, [viewedProductIds, isHydrated])

  const addViewedProduct = useCallback((productId: string) => {
    setViewedProductIds((prev) => {
      if (prev.includes(productId)) return prev
      return [...prev, productId].slice(-20) // Keep last 20
    })
  }, [])

  const clearBrowsingHistory = useCallback(() => {
    setViewedProductIds([])
  }, [])

  return (
    <BrowsingContext.Provider value={{ viewedProductIds, addViewedProduct, clearBrowsingHistory }}>
      {children}
    </BrowsingContext.Provider>
  )
}

export function useBrowsingHistory() {
  const context = useContext(BrowsingContext)
  if (!context) {
    throw new Error("useBrowsingHistory must be used within a BrowsingProvider")
  }
  return context
}
