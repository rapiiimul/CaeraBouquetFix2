import { HeroSection } from "@/components/home/hero-section"
import { PromoSection } from "@/components/home/promo-section"
import { CategoriesSection } from "@/components/home/categories-section"
import { FeaturedSection } from "@/components/home/featured-section"
import { RecommendationsSection } from "@/components/home/recommendations-section"
import { CtaSection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PromoSection />
      <CategoriesSection />
      <FeaturedSection />
      <RecommendationsSection />
      <CtaSection />
    </>
  )
}
