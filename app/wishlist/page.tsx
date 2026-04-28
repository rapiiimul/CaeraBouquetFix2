import type { Metadata } from "next"
import { WishlistContent } from "@/components/wishlist/wishlist-content"

export const metadata: Metadata = {
  title: "Wishlist - CaeraBouquet",
  description: "Lihat produk favorit Anda di wishlist",
}

export default function WishlistPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <WishlistContent />
      </div>
    </main>
  )
}
