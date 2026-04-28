"use client"

import Image from "next/image"
import Link from "next/link"
import { X, Heart } from "lucide-react"
import { useWishlist } from "@/lib/wishlist-context"
import { formatPrice } from "@/lib/data"
import { Button } from "@/components/ui/button"

export function WishlistDrawer() {
  const { items, removeItem, isWishlistOpen, setIsWishlistOpen } = useWishlist()

  return (
    <div
      className={`fixed inset-0 z-50 bg-black/50 transition-opacity ${
        isWishlistOpen ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
      onClick={() => setIsWishlistOpen(false)}
    >
      <div
        className={`fixed right-0 top-0 h-full w-full max-w-md transform bg-background transition-transform duration-200 shadow-lg ${
          isWishlistOpen ? "translate-x-0" : "translate-x-full"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border p-4">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-red-500 fill-red-500" />
            <h2 className="text-lg font-semibold">Wishlist</h2>
            {items.length > 0 && (
              <span className="ml-2 text-sm text-muted-foreground">
                ({items.length})
              </span>
            )}
          </div>
          <button
            onClick={() => setIsWishlistOpen(false)}
            className="rounded-full p-1 hover:bg-secondary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex h-[calc(100vh-140px)] flex-col overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
              <Heart className="h-12 w-12 text-muted-foreground/30" />
              <p className="text-sm text-muted-foreground">
                Wishlist Anda kosong
              </p>
              <Link href="/katalog">
                <Button variant="outline" size="sm">
                  Lihat Produk
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4 p-4">
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 rounded-lg border border-border p-3"
                >
                  <Link
                    href={`/produk/${item.product.slug}`}
                    className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-secondary"
                  >
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      width={80}
                      height={80}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <Link
                        href={`/produk/${item.product.slug}`}
                        className="line-clamp-1 text-sm font-medium hover:text-primary"
                      >
                        {item.product.name}
                      </Link>
                      <p className="text-sm font-semibold text-primary">
                        {formatPrice(item.product.price)}
                      </p>
                    </div>

                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="self-start text-xs text-muted-foreground hover:text-destructive"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border p-4">
            <Link href="/wishlist" className="block">
              <Button className="w-full" onClick={() => setIsWishlistOpen(false)}>
                Lihat Wishlist Lengkap
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
