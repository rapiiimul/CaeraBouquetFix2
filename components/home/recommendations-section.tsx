"use client"

import { useEffect, useState } from "react"
import { Sparkles } from "lucide-react"
import { useBrowsingHistory } from "@/lib/browsing-context"
import { getPersonalizedRecommendations, type Product } from "@/lib/data"
import { ProductCard } from "@/components/product-card"

export function RecommendationsSection() {
  const { viewedProductIds } = useBrowsingHistory()
  const [recommendations, setRecommendations] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadRecommendations = async () => {
      try {
        const recs = await getPersonalizedRecommendations(viewedProductIds, 4)
        setRecommendations(recs)
      } catch (error) {
        console.error("Failed to load recommendations:", error)
      } finally {
        setLoading(false)
      }
    }

    loadRecommendations()
  }, [viewedProductIds])

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              Rekomendasi untuk Anda
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance">
            {viewedProductIds.length > 0
              ? "Berdasarkan Minat Anda"
              : "Mungkin Anda Suka"}
          </h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto text-pretty">
            {viewedProductIds.length > 0
              ? "Sistem rekomendasi kami memilih buket yang cocok berdasarkan produk yang telah Anda lihat."
              : "Pilihan buket terbaik yang kami rekomendasikan khusus untuk Anda."}
          </p>
        </div>

        {/* Products grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-80 bg-secondary rounded-lg animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendations.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
