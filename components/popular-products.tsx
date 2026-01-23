import { getPopularProducts } from "@/lib/products"
import { ProductCard } from "@/components/product-card"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function PopularProducts() {
  const products = getPopularProducts()

  return (
    <section className="py-16 animate-fade-in">
      <div className="container mx-auto px-4">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold md:text-3xl transition-smooth">Productos populares</h2>
          <Link href="/tienda">
            <Button variant="ghost" className="gap-2 transition-smooth hover:text-primary hover:bg-primary/10">
              Ver todo
              <ArrowRight className="h-4 w-4 transition-smooth group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, index) => (
            <div key={product.id} style={{ animation: `slideUpFade 0.6s ease-out ${index * 0.1}s both` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
