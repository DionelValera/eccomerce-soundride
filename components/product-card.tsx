"use client"

import Image from "next/image"
import Link from "next/link"
import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-provider"
import type { Product } from "@/lib/products"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart()

  return (
    <div className="group overflow-hidden rounded-xl border border-border bg-card transition-smooth hover:border-primary/50 hover:shadow-xl hover:shadow-primary/20">
      <Link href={`/producto/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-secondary">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover transition-smooth duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>
      </Link>
      <div className="p-4">
        <Link href={`/producto/${product.id}`}>
          <h3 className="line-clamp-1 font-semibold transition-smooth group-hover:text-primary">{product.name}</h3>
        </Link>
        <p className="mt-1 text-xl font-bold text-primary">${product.price}</p>
        <Button
          onClick={() => addItem(product)}
          className="mt-4 w-full gap-2 transition-smooth hover:shadow-lg hover:shadow-primary/50"
          size="sm"
        >
          <ShoppingCart className="h-4 w-4 transition-smooth group-active:rotate-12" />
          Agregar al carrito
        </Button>
      </div>
    </div>
  )
}
