"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart, ArrowRight } from "lucide-react"
import { useWishlist } from "@/lib/wishlist-context"
import { formatPrice } from "@/lib/data"
import { Button } from "@/components/ui/button"

export function WishlistContent() {
  const { items, removeItem } = useWishlist()

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 text-center">
        <Heart className="h-16 w-16 text-muted-foreground/30" />
        <div>
          <h2 className="text-2xl font-bold mb-2">Wishlist Kosong</h2>
          <p className="text-muted-foreground mb-6">
            Mulai menambahkan produk favorit ke wishlist Anda
          </p>
        </div>
        <Link href="/katalog">
          <Button>
            Belanja Sekarang <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Wishlist Saya</h1>
        <p className="text-muted-foreground mt-1">
          {items.length} produk dalam wishlist
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.product.id}
            className="group rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow"
          >
            {/* Image */}
            <Link
              href={`/produk/${item.product.slug}`}
              className="relative h-64 overflow-hidden bg-secondary block"
            >
              <Image
                src={item.product.image}
                alt={item.product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform"
              />
            </Link>

            {/* Content */}
            <div className="p-4">
              <Link
                href={`/produk/${item.product.slug}`}
                className="block mb-2"
              >
                <h3 className="font-semibold line-clamp-2 hover:text-primary">
                  {item.product.name}
                </h3>
              </Link>

              <p className="text-lg font-bold text-primary mb-4">
                {formatPrice(item.product.price)}
              </p>

              <div className="flex gap-2">
                <Link href={`/produk/${item.product.slug}`} className="flex-1">
                  <Button variant="outline" className="w-full" size="sm">
                    Lihat Detail
                  </Button>
                </Link>
                <button
                  onClick={() => removeItem(item.product.id)}
                  className="px-3 py-2 rounded-md text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-colors"
                  title="Hapus dari wishlist"
                >
                  <Heart className="h-4 w-4 fill-current" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
