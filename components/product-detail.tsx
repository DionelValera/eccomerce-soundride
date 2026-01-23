"use client"

import Image from "next/image"
import Link from "next/link"
import { ShoppingCart, MessageCircle, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-provider"
import { ProductCard } from "@/components/product-card"
import type { Product } from "@/lib/products"

interface ProductDetailProps {
  product: Product
  relatedProducts: Product[]
}

export function ProductDetail({ product, relatedProducts }: ProductDetailProps) {
  const { addItem } = useCart()

  const whatsappMessage = encodeURIComponent(
    `Hola! Me interesa el producto: ${product.name} ($${product.price}). ¿Está disponible?`,
  )

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <Link
        href="/tienda"
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-smooth hover:text-foreground hover:translate-x-1"
      >
        <ChevronLeft className="h-4 w-4 transition-smooth" />
        Volver a la tienda
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-secondary animate-slide-up-fade">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover transition-smooth duration-500 hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100" />
        </div>

        <div className="flex flex-col animate-slide-in-left" style={{ animation: "slideInFromLeft 0.6s ease-out" }}>
          <h1 className="text-3xl font-bold transition-smooth">{product.name}</h1>
          <p className="mt-2 text-3xl font-bold text-primary transition-smooth">${product.price}</p>

          <p className="mt-6 text-muted-foreground transition-smooth">{product.description}</p>

          <div className="mt-6">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground transition-smooth">
              Especificaciones
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.specs.map((spec, idx) => (
                <span
                  key={spec}
                  style={{ animation: `slideUpFade 0.4s ease-out ${idx * 0.08}s both` }}
                  className="rounded-full bg-secondary px-3 py-1 text-sm transition-smooth hover:bg-primary hover:text-primary-foreground"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              onClick={() => addItem(product)}
              size="lg"
              className="flex-1 gap-2 transition-smooth hover:shadow-lg hover:shadow-primary/50 active:scale-95"
            >
              <ShoppingCart className="h-5 w-5 transition-smooth" />
              Agregar al carrito
            </Button>
            <a
              href={`https://wa.me/+584125476512?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1"
            >
              <Button
                variant="outline"
                size="lg"
                className="w-full gap-2 bg-transparent transition-smooth hover:border-primary hover:text-primary"
              >
                <MessageCircle className="h-5 w-5 transition-smooth" />
                Consultar por WhatsApp
              </Button>
            </a>
          </div>

          <div className="mt-6 rounded-lg bg-secondary/50 p-4 transition-smooth hover:bg-secondary">
            <p className="text-sm text-muted-foreground transition-smooth">
              El precio es referencial. El monto final se confirma al momento de coordinar tu pedido por WhatsApp.
            </p>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-16 animate-fade-in">
          <h2 className="mb-6 text-2xl font-bold transition-smooth">Productos relacionados</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((p, idx) => (
              <div key={p.id} style={{ animation: `slideUpFade 0.5s ease-out ${idx * 0.1}s both` }}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
