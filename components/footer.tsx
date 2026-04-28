import Link from "next/link"
import { Flower2 } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Flower2 className="h-6 w-6 text-primary" />
              <span className="font-serif text-lg font-bold text-foreground">
                CaeraBouquet
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Rangkaian bunga segar berkualitas premium untuk setiap momen
              istimewa dalam hidup Anda.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-semibold text-foreground mb-4">
              Menu
            </h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href="/"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  href="/katalog"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Katalog
                </Link>
              </li>
              <li>
                <Link
                  href="/keranjang"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Keranjang
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-serif font-semibold text-foreground mb-4">
              Kategori
            </h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  href="/katalog?category=pernikahan"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Pernikahan
                </Link>
              </li>
              <li>
                <Link
                  href="/katalog?category=ulang-tahun"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Ulang Tahun
                </Link>
              </li>
              <li>
                <Link
                  href="/katalog?category=romantis"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Romantis
                </Link>
              </li>
              <li>
                <Link
                  href="/katalog?category=duka-cita"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Duka Cita
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif font-semibold text-foreground mb-4">
              Kontak
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li>Jl. Bunga Indah No. 42</li>
              <li>Jakarta Selatan, 12345</li>
              <li>+62 812-3456-7890</li>
              <li>hello@caerabouquet.id</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; 2026 CaeraBouquet. Semua hak dilindungi.
          </p>
          <div className="flex gap-6">
            <span className="text-xs text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
              Kebijakan Privasi
            </span>
            <span className="text-xs text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
              Syarat & Ketentuan
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
