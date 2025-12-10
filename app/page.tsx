import { Header } from "@/components/header"
import { HeroSection } from "@/components/storefront/hero-section"
import { ProductGrid } from "@/components/storefront/product-grid"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProductGrid />
      </main>
      <Footer />
    </div>
  )
}
