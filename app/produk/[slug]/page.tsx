import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getProductBySlug, products } from "@/lib/data"
import { ProductDetail } from "@/components/product/product-detail"

interface Props {
  params: Promise<{ slug: string }>
}

// Generate static params for common products (fallback to dynamic for others)
export async function generateStaticParams() {
  try {
    // Use fallback products for static generation
    return products.slice(0, 10).map((product) => ({
      slug: product.slug,
    }))
  } catch (error) {
    // Fallback to empty array if error
    return []
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) {
    return { title: "Produk Tidak Ditemukan - CaeraBouquet" }
  }

  return {
    title: `${product.name} - CaeraBouquet`,
    description: product.description,
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params
  const product = await getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  return <ProductDetail product={product} />
}
