import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { categories } from "@/lib/data"

export function CategoriesSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">
            Koleksi Kami
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground text-balance">
            Pilih Berdasarkan Momen
          </h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto text-pretty">
            Temukan buket bunga yang sempurna untuk setiap acara dan momen
            istimewa dalam hidup Anda.
          </p>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/katalog?category=${category.slug}`}
              className="group relative aspect-[3/4] rounded-xl overflow-hidden"
            >
              <Image
                src={category.image}
                alt={`Kategori ${category.name}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-foreground/40 group-hover:bg-foreground/50 transition-colors" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                <h3 className="font-serif text-xl font-bold text-card">
                  {category.name}
                </h3>
                <p className="text-sm text-card/80 mt-1">
                  {category.productCount} Produk
                </p>
                <div className="mt-3 flex items-center gap-1 text-xs font-medium text-card group-hover:gap-2 transition-all">
                  Lihat Koleksi
                  <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
