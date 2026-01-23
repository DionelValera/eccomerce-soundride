"use client"

import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { ProductCard } from "@/components/product-card"
import { products, categories } from "@/lib/products"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function TiendaContent() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("categoria")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryParam)
  const [priceFilter, setPriceFilter] = useState<string | null>(null)

  const filteredProducts = useMemo(() => {
    let filtered = products

    if (selectedCategory) {
      filtered = filtered.filter((p) => p.category === selectedCategory)
    }

    if (priceFilter) {
      if (priceFilter === "low") {
        filtered = filtered.filter((p) => p.price < 100)
      } else if (priceFilter === "mid") {
        filtered = filtered.filter((p) => p.price >= 100 && p.price < 200)
      } else if (priceFilter === "high") {
        filtered = filtered.filter((p) => p.price >= 200)
      }
    }

    return filtered
  }, [selectedCategory, priceFilter])

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <h1 className="mb-8 text-3xl font-bold transition-smooth">Tienda</h1>

      <div className="mb-8 flex flex-wrap gap-4 animate-slide-up-fade">
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedCategory === null ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(null)}
            className={cn(
              "transition-smooth hover:shadow-md",
              selectedCategory === null ? "" : "bg-transparent"
            )}
          >
            Todos
          </Button>
          {categories.map((cat, idx) => (
            <Button
              key={cat.id}
              variant={selectedCategory === cat.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(cat.id)}
              style={{ animation: `slideUpFade 0.4s ease-out ${idx * 0.05}s both` }}
              className={cn(
                "transition-smooth hover:shadow-md",
                selectedCategory === cat.id ? "" : "bg-transparent"
              )}
            >
              {cat.name}
            </Button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 border-l border-border pl-4">
          <Button
            variant={priceFilter === null ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setPriceFilter(null)}
            className="transition-smooth hover:shadow-md"
          >
            Cualquier precio
          </Button>
          <Button
            variant={priceFilter === "low" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setPriceFilter("low")}
            className="transition-smooth hover:shadow-md"
          >
            {"< $100"}
          </Button>
          <Button
            variant={priceFilter === "mid" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setPriceFilter("mid")}
            className="transition-smooth hover:shadow-md"
          >
            $100 - $200
          </Button>
          <Button
            variant={priceFilter === "high" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setPriceFilter("high")}
            className="transition-smooth hover:shadow-md"
          >
            {"> $200"}
          </Button>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-lg border border-border bg-card p-12 text-center animate-fade-in">
          <p className="text-muted-foreground transition-smooth">No se encontraron productos con estos filtros.</p>
          <Button
            variant="link"
            onClick={() => {
              setSelectedCategory(null)
              setPriceFilter(null)
            }}
            className="mt-4 transition-smooth"
          >
            Limpiar filtros
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product, index) => (
            <div key={product.id} style={{ animation: `slideUpFade 0.5s ease-out ${index * 0.06}s both` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
