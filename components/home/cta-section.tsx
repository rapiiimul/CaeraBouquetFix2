import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section className="py-16 lg:py-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-balance">
          Kirim Kebahagiaan Hari Ini
        </h2>
        <p className="mt-4 text-primary-foreground/80 max-w-lg mx-auto leading-relaxed text-pretty">
          Pesan buket bunga segar dan kirimkan sebagai hadiah untuk orang
          terkasih. Pengiriman cepat dan aman ke seluruh Jakarta.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-medium px-8"
            asChild
          >
            <Link href="/katalog">
              Pesan Sekarang
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
