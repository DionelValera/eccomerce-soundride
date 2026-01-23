import { HeroSection } from "@/components/hero-section"
import { CategoriesSection } from "@/components/categories-section"
import { PopularProducts } from "@/components/popular-products"
import { HowItWorks } from "@/components/how-it-works"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <PopularProducts />
      <HowItWorks />
    </>
  )
}
