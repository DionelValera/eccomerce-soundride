"use client"

import Image from "next/image"
import Link from "next/link"
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/components/cart-provider"

export default function CarritoPage() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCart()

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 animate-fade-in">
        <div className="mx-auto max-w-md text-center animate-slide-up-fade">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-secondary transition-smooth hover:scale-110">
            <ShoppingBag className="h-10 w-10 text-muted-foreground transition-smooth" />
          </div>
          <h1 className="mb-2 text-2xl font-bold transition-smooth">Tu carrito está vacío</h1>
          <p className="mb-6 text-muted-foreground transition-smooth">
            Explora nuestro catálogo y encuentra los productos perfectos para tu vehículo.
          </p>
          <Link href="/tienda">
            <Button size="lg" className="gap-2 transition-smooth hover:shadow-lg hover:shadow-primary/50">
              Ver productos
              <ArrowRight className="h-4 w-4 transition-smooth group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <h1 className="mb-8 text-3xl font-bold transition-smooth">
        Tu carrito ({totalItems} {totalItems === 1 ? "producto" : "productos"})
      </h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {items.map(({ product, quantity }, idx) => (
              <div
                key={product.id}
                style={{ animation: `slideUpFade 0.5s ease-out ${idx * 0.1}s both` }}
                className="flex gap-4 rounded-xl border border-border bg-card p-4 transition-smooth hover:border-primary/50 hover:shadow-lg"
              >
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-secondary">
                  <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
                </div>

                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between">
                    <div>
                      <Link href={`/producto/${product.id}`} className="font-semibold transition-smooth hover:text-primary">
                        {product.name}
                      </Link>
                      <p className="mt-1 text-lg font-bold text-primary transition-smooth">${product.price}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeItem(product.id)}
                      className="text-muted-foreground transition-smooth hover:text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4 transition-smooth" />
                    </Button>
                  </div>

                  <div className="mt-auto flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 bg-transparent transition-smooth hover:bg-primary/20"
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                    >
                      <Minus className="h-4 w-4 transition-smooth" />
                    </Button>
                    <span className="w-8 text-center font-medium transition-smooth">{quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 bg-transparent transition-smooth hover:bg-primary/20"
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                    >
                      <Plus className="h-4 w-4 transition-smooth" />
                    </Button>
                    <span className="ml-auto text-sm text-muted-foreground transition-smooth">
                      Subtotal: ${product.price * quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-xl border border-border bg-card p-6 transition-smooth hover:shadow-lg animate-slide-up-fade">
            <h2 className="mb-4 text-lg font-semibold transition-smooth">Resumen del pedido</h2>

            <div className="space-y-3">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex justify-between text-sm transition-smooth">
                  <span className="text-muted-foreground transition-smooth">
                    {product.name} x{quantity}
                  </span>
                  <span className="transition-smooth">${product.price * quantity}</span>
                </div>
              ))}
            </div>

            <div className="my-4 border-t border-border" />

            <div className="flex justify-between text-lg font-bold transition-smooth">
              <span>Total (referencial)</span>
              <span className="text-primary transition-smooth">${totalPrice}</span>
            </div>

            <p className="mt-2 text-xs text-muted-foreground transition-smooth">El monto final se confirma al coordinar tu pedido.</p>

            <Link href="/checkout" className="mt-6 block">
              <Button size="lg" className="w-full gap-2 transition-smooth hover:shadow-lg hover:shadow-primary/50 active:scale-95">
                Finalizar pedido
                <ArrowRight className="h-4 w-4 transition-smooth group-hover:translate-x-1" />
              </Button>
            </Link>

            <Link href="/tienda" className="mt-3 block">
              <Button variant="outline" className="w-full bg-transparent transition-smooth hover:border-primary hover:text-primary">
                Seguir comprando
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
