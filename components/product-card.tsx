"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart, Star } from "lucide-react"
import { useWishlist } from "@/lib/wishlist-context"
import { formatPrice, type Product } from "@/lib/data"
import { Button } from "@/components/ui/button"

export function ProductCard({ product }: { product: Product }) {
  const { addItem, isItemInWishlist } = useWishlist()
  const isInWishlist = isItemInWishlist(product.id)

  return (
    <div className="group flex flex-col bg-card rounded-xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300">
      {/* Image */}
      <Link
        href={`/produk/${product.slug}`}
        className="relative aspect-[4/5] overflow-hidden"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide bg-accent text-accent-foreground rounded-full">
              Baru
            </span>
          )}
          {product.isBestSeller && (
            <span className="px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide bg-primary text-primary-foreground rounded-full">
              Terlaris
            </span>
          )}
          {product.originalPrice && (
            <span className="px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide bg-destructive text-primary-foreground rounded-full">
              Diskon
            </span>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="flex flex-col gap-2 p-4">
        <Link href={`/produk/${product.slug}`}>
          <h3 className="font-serif font-semibold text-foreground group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <Star className="h-3.5 w-3.5 fill-primary text-primary" />
          <span className="text-xs font-medium text-foreground">
            {product.rating}
          </span>
          <span className="text-xs text-muted-foreground">
            ({product.reviewCount})
          </span>
        </div>

        {/* Price & Add to Cart */}
        <div className="flex items-center justify-between mt-1">
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-foreground">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <Button
            size="sm"
            variant={isInWishlist ? "default" : "outline"}
            className="h-8 w-8 p-0"
            onClick={() => addItem(product)}
            aria-label={`Tambah ${product.name} ke wishlist`}
          >
            <Heart className={`h-4 w-4 ${isInWishlist ? "fill-current" : ""}`} />
          </Button>
        </div>
      </div>
    </div>
  )
}
