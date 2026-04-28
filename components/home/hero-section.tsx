import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12 py-16 lg:py-24">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold uppercase tracking-widest text-primary bg-primary/10 rounded-full">
              Gratis Ongkir untuk Pesanan Pertama
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Keindahan Bunga untuk Setiap Momen Istimewa
            </h1>
            <p className="mt-6 text-base lg:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 text-pretty">
              Rangkaian buket bunga segar berkualitas premium, dirangkai dengan
              penuh cinta oleh florist berpengalaman. Pengiriman cepat ke seluruh
              Jakarta.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-8"
                asChild
              >
                <Link href="/katalog">
                  Lihat Katalog
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-foreground/20 text-foreground hover:bg-foreground/5"
                asChild
              >
                <Link href="/katalog?category=pernikahan">Buket Pernikahan</Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-10 flex items-center gap-8 justify-center lg:justify-start">
              <div>
                <p className="font-serif text-2xl font-bold text-foreground">
                  2.5K+
                </p>
                <p className="text-xs text-muted-foreground">Buket Terjual</p>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <p className="font-serif text-2xl font-bold text-foreground">
                  4.9
                </p>
                <p className="text-xs text-muted-foreground">Rating</p>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <p className="font-serif text-2xl font-bold text-foreground">
                  50+
                </p>
                <p className="text-xs text-muted-foreground">Jenis Buket</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="flex-1 relative">
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:max-w-lg rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/images/hero-bouquet.jpg"
                alt="Buket bunga premium CaeraBouquet"
                fill
                className="object-cover"
                priority
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-4 -left-4 lg:bottom-8 lg:-left-8 bg-card rounded-xl shadow-lg p-4 border border-border">
              <p className="text-xs text-muted-foreground">Mulai dari</p>
              <p className="font-serif text-lg font-bold text-primary">
                Rp 250.000
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
