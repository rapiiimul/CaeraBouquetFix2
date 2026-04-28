import { Truck, Shield, Clock, Gift } from "lucide-react"

const features = [
  {
    icon: Truck,
    title: "Pengiriman Cepat",
    description: "Pengiriman same-day ke seluruh area Jakarta dan sekitarnya.",
  },
  {
    icon: Shield,
    title: "Kualitas Terjamin",
    description: "Bunga segar pilihan terbaik dengan jaminan kesegaran.",
  },
  {
    icon: Clock,
    title: "Layanan 24 Jam",
    description: "Pesan kapan saja, kami siap melayani kebutuhan Anda.",
  },
  {
    icon: Gift,
    title: "Gratis Kartu Ucapan",
    description: "Setiap pembelian buket mendapat kartu ucapan gratis.",
  },
]

export function PromoSection() {
  return (
    <section className="py-16 lg:py-20 bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center text-center gap-3 p-6 rounded-xl border border-border bg-background hover:shadow-md transition-shadow"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-serif font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
