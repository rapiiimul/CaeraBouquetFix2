import type { Metadata, Viewport } from "next"
import { DM_Sans, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { AuthProvider } from "@/lib/auth-context"
import { WishlistProvider } from "@/lib/wishlist-context"
import { BrowsingProvider } from "@/lib/browsing-context"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { WishlistDrawer } from "@/components/wishlist-drawer"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

export const metadata: Metadata = {
  title: "CaeraBouquet - Buket Bunga Premium",
  description:
    "Pesan buket bunga segar premium untuk setiap momen istimewa. Pengiriman cepat, kualitas terjamin. Buket pernikahan, ulang tahun, romantis, dan lainnya.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#c4706a",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="id">
      <body
        className={`${dmSans.variable} ${playfair.variable} font-sans antialiased`}
      >
        <AuthProvider>
          <WishlistProvider>
            <BrowsingProvider>
              <Navbar />
              <WishlistDrawer />
              <main className="min-h-screen">{children}</main>
              <Footer />
            </BrowsingProvider>
          </WishlistProvider>
          <Analytics />
        </AuthProvider>
      </body>
    </html>
  )
}
