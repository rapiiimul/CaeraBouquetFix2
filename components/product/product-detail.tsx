"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Star,
  Heart,
  Minus,
  Plus,
  Truck,
  Shield,
  ArrowLeft,
  Sparkles,
} from "lucide-react"
import { useWishlist } from "@/lib/wishlist-context"
import { useBrowsingHistory } from "@/lib/browsing-context"
import {
  formatPrice,
  getRecommendations,
  type Product,
} from "@/lib/data"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"

export function ProductDetail({ product }: { product: Product }) {
  const { addItem, removeItem, isItemInWishlist } = useWishlist()
  const { addViewedProduct } = useBrowsingHistory()
  const isInWishlist = isItemInWishlist(product.id)
  const [quantity, setQuantity] = useState(1)
  const [recommendations, setRecommendations] = useState<Product[]>([])
  const [loadingRecs, setLoadingRecs] = useState(true)

  useEffect(() => {
    const loadRecommendations = async () => {
      try {
        const recs = await getRecommendations(product, 4)
        setRecommendations(recs)
      } catch (error) {
        console.error("Failed to load recommendations:", error)
      } finally {
        setLoadingRecs(false)
      }
    }

    loadRecommendations()
    addViewedProduct(product.id)
  }, [product.id, addViewedProduct])

  return (
    <div>
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">
            Beranda
          </Link>
          <span>/</span>
          <Link
            href="/katalog"
            className="hover:text-foreground transition-colors"
          >
            Katalog
          </Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>
      </div>

      {/* Product Detail */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Image */}
          <div className="flex-1">
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-secondary">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && (
                  <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wide bg-accent text-accent-foreground rounded-full">
                    Baru
                  </span>
                )}
                {product.isBestSeller && (
                  <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wide bg-primary text-primary-foreground rounded-full">
                    Terlaris
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 flex flex-col">
            <Link
              href="/katalog"
              className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Katalog
            </Link>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-primary text-primary"
                        : "fill-muted text-muted"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-foreground">
                {product.rating}
              </span>
              <span className="text-sm text-muted-foreground">
                ({product.reviewCount} ulasan)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mt-6">
              <span className="font-serif text-3xl font-bold text-primary">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              {product.originalPrice && (
                <span className="px-2 py-0.5 text-xs font-semibold bg-destructive/10 text-destructive rounded-full">
                  Hemat{" "}
                  {formatPrice(product.originalPrice - product.price)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="mt-6 text-muted-foreground leading-relaxed">
              {product.longDescription}
            </p>

            {/* Flowers */}
            <div className="mt-6">
              <h3 className="text-sm font-medium text-foreground mb-2">
                Komposisi Bunga:
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.flowers.map((flower) => (
                  <span
                    key={flower}
                    className="px-3 py-1 text-xs rounded-full bg-secondary text-secondary-foreground border border-border"
                  >
                    {flower}
                  </span>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Add to Wishlist Button */}
              <Button
                size="lg"
                variant={isInWishlist ? "default" : "outline"}
                className="flex-1 sm:flex-initial font-medium px-8"
                onClick={() => {
                  if (isInWishlist) {
                    removeItem(product.id)
                  } else {
                    addItem(product)
                  }
                }}
              >
                <Heart className={`h-4 w-4 mr-2 ${isInWishlist ? "fill-current" : ""}`} />
                {isInWishlist ? "Hapus dari Wishlist" : "Tambah ke Wishlist"}
              </Button>

              {/* View Wishlist */}
              <Link href="/wishlist">
                <Button variant="outline" size="lg" className="font-medium px-8">
                  Lihat Wishlist
                </Button>
              </Link>
            </div>

            {/* Features */}
            <div className="mt-8 flex flex-col gap-3 p-4 rounded-lg bg-secondary/50 border border-border">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-accent" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Pengiriman Same-Day
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Pesan sebelum jam 14:00 untuk pengiriman hari ini
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-accent" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Garansi Kesegaran
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Bunga segar atau uang kembali
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        {loadingRecs ? (
          <div className="mt-16 lg:mt-24">
            <div className="flex items-center gap-2 mb-8">
              <Sparkles className="h-5 w-5 text-primary" />
              <h2 className="font-serif text-2xl font-bold text-foreground">
                Rekomendasi untuk Anda
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-80 bg-secondary rounded-lg animate-pulse"></div>
              ))}
            </div>
          </div>
        ) : recommendations.length > 0 ? (
          <div className="mt-16 lg:mt-24">
            <div className="flex items-center gap-2 mb-8">
              <Sparkles className="h-5 w-5 text-primary" />
              <h2 className="font-serif text-2xl font-bold text-foreground">
                Rekomendasi untuk Anda
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendations.map((rec) => (
                <ProductCard key={rec.id} product={rec} />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
