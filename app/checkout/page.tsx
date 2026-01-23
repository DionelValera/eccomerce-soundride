"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ChevronLeft, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCart } from "@/components/cart-provider"

export default function CheckoutPage() {
  const { items, totalPrice } = useCart()
  const [formData, setFormData] = useState({
    nombre: "",
    pais: "",
    whatsapp: "",
    comentario: "",
  })

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 animate-fade-in">
        <div className="mx-auto max-w-md text-center animate-slide-up-fade">
          <h1 className="mb-4 text-2xl font-bold transition-smooth">No hay productos en tu carrito</h1>
          <Link href="/tienda">
            <Button className="transition-smooth hover:shadow-lg hover:shadow-primary/50">Ver productos</Button>
          </Link>
        </div>
      </div>
    )
  }

  const buildWhatsAppMessage = () => {
    let message = `¡Hola! Quiero hacer un pedido:\n\n`
    message += `*Cliente:* ${formData.nombre}\n`
    message += `*País:* ${formData.pais}\n`
    message += `*WhatsApp:* ${formData.whatsapp}\n\n`
    message += `*Productos:*\n`

    items.forEach(({ product, quantity }) => {
      message += `- ${product.name} x${quantity} ($${product.price * quantity})\n`
    })

    message += `\n*Total referencial:* $${totalPrice}\n`

    if (formData.comentario) {
      message += `\n*Comentario:* ${formData.comentario}`
    }

    return encodeURIComponent(message)
  }

  const handleSubmit = () => {
    if (!formData.nombre || !formData.pais || !formData.whatsapp) {
      return
    }
    const message = buildWhatsAppMessage()
    window.open(`https://wa.me/+584125476512?text=${message}`, "_blank")
  }

  const isFormValid = formData.nombre && formData.pais && formData.whatsapp

  return (
    <div className="container mx-auto px-4 py-8 animate-fade-in">
      <Link
        href="/carrito"
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-smooth hover:text-foreground hover:translate-x-1"
      >
        <ChevronLeft className="h-4 w-4 transition-smooth" />
        Volver al carrito
      </Link>

      <h1 className="mb-8 text-3xl font-bold transition-smooth">Finalizar pedido</h1>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="animate-slide-in-left" style={{ animation: "slideInFromLeft 0.6s ease-out" }}>
          <div className="rounded-xl border border-border bg-card p-6 transition-smooth hover:shadow-lg">
            <h2 className="mb-6 text-lg font-semibold transition-smooth">Tus datos</h2>

            <div className="space-y-4">
              <div className="animate-slide-up-fade" style={{ animation: "slideUpFade 0.5s ease-out 0.1s both" }}>
                <Label htmlFor="nombre" className="transition-smooth">Nombre completo *</Label>
                <Input
                  id="nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  placeholder="Tu nombre"
                  className="mt-1 transition-smooth focus:shadow-md"
                />
              </div>

              <div>
                <Label htmlFor="pais">País *</Label>
                <Select value={formData.pais} onValueChange={(value) => setFormData({ ...formData, pais: value })}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Selecciona tu país" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USA">Estados Unidos</SelectItem>
                    <SelectItem value="Venezuela">Venezuela</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="whatsapp">Número de WhatsApp *</Label>
                <Input
                  id="whatsapp"
                  type="tel"
                  value={formData.whatsapp}
                  onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                  placeholder="+58 123 456 7890"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="comentario">Comentario (opcional)</Label>
                <Textarea
                  id="comentario"
                  value={formData.comentario}
                  onChange={(e) => setFormData({ ...formData, comentario: e.target.value })}
                  placeholder="¿Alguna pregunta o nota sobre tu pedido?"
                  className="mt-1"
                  rows={3}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="animate-slide-up-fade" style={{ animation: "slideUpFade 0.6s ease-out 0.2s both" }}>
          <div className="rounded-xl border border-border bg-card p-6 transition-smooth hover:shadow-lg sticky top-24">
            <h2 className="mb-4 text-lg font-semibold transition-smooth">Resumen del pedido</h2>

            <div className="max-h-64 space-y-3 overflow-y-auto">
              {items.map(({ product, quantity }, idx) => (
                <div
                  key={product.id}
                  style={{ animation: `slideUpFade 0.4s ease-out ${0.3 + idx * 0.08}s both` }}
                  className="flex items-center gap-3 transition-smooth rounded p-2 hover:bg-secondary/50"
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-secondary transition-smooth hover:scale-110">
                    <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium line-clamp-1 transition-smooth">{product.name}</p>
                    <p className="text-xs text-muted-foreground transition-smooth">Cantidad: {quantity}</p>
                  </div>
                  <p className="text-sm font-semibold transition-smooth">${product.price * quantity}</p>
                </div>
              ))}
            </div>

            <div className="my-4 border-t border-border" />

            <div className="flex justify-between text-lg font-bold transition-smooth">
              <span>Total (referencial)</span>
              <span className="text-primary transition-smooth">${totalPrice}</span>
            </div>

            <Button
              onClick={handleSubmit}
              disabled={!isFormValid}
              size="lg"
              className="mt-6 w-full gap-2 bg-[#25D366] hover:bg-[#20BD5A] transition-smooth hover:shadow-lg hover:shadow-[#25D366]/50 active:scale-95"
            >
              <MessageCircle className="h-5 w-5 transition-smooth" />
              Enviar pedido por WhatsApp
            </Button>

            <p className="mt-4 text-center text-xs text-muted-foreground transition-smooth">
              Al enviar, serás redirigido a WhatsApp con tu pedido pre-armado. Un representante te contactará para
              confirmar disponibilidad, precio final y coordinar el pago.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
