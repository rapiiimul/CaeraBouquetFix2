import { Suspense } from "react"
import type { Metadata } from "next"
import { CatalogContent } from "@/components/catalog/catalog-content"

export const metadata: Metadata = {
  title: "Katalog Buket Bunga - CaeraBouquet",
  description:
    "Jelajahi koleksi buket bunga premium kami. Buket pernikahan, ulang tahun, romantis, dan banyak lagi.",
}

export default function KatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[50vh]">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  )
}
