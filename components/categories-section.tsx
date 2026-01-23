import type React from "react"
import Link from "next/link"
import { Speaker, Zap, Volume2, Cable } from "lucide-react"
import { categories } from "@/lib/products"

const iconMap: Record<string, React.ElementType> = {
  speaker: Speaker,
  zap: Zap,
  "volume-2": Volume2,
  cable: Cable,
}

export function CategoriesSection() {
  return (
    <section className="border-y border-border bg-card py-16 animate-fade-in">
      <div className="container mx-auto px-4">
        <h2 className="mb-8 text-center text-2xl font-bold md:text-3xl transition-smooth">Categorías</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon]
            return (
              <Link
                key={category.id}
                href={`/tienda?categoria=${category.id}`}
                style={{ animation: `slideUpFade 0.5s ease-out ${index * 0.1}s both` }}
                className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-background p-6 transition-smooth hover:border-primary hover:shadow-xl hover:shadow-primary/20 hover:-translate-y-1"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary transition-smooth group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/50">
                  <Icon className="h-7 w-7 text-foreground transition-smooth group-hover:text-primary-foreground group-hover:scale-110" />
                </div>
                <span className="text-sm font-medium transition-smooth">{category.name}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
