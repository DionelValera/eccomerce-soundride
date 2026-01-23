import { Search, ShoppingCart, MessageCircle } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Elige productos",
    description: "Explora nuestro catálogo y encuentra lo que necesitas.",
  },
  {
    icon: ShoppingCart,
    title: "Agrégalos al carrito",
    description: "Añade los productos que deseas comprar a tu carrito.",
  },
  {
    icon: MessageCircle,
    title: "Finaliza por WhatsApp",
    description: "Envía tu pedido y coordina el pago y envío con nosotros.",
  },
]

export function HowItWorks() {
  return (
    <section className="bg-card py-16 animate-fade-in">
      <div className="container mx-auto px-4">
        <h2 className="mb-12 text-center text-2xl font-bold md:text-3xl transition-smooth">Cómo funciona</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.title}
              style={{ animation: `slideUpFade 0.6s ease-out ${index * 0.15}s both` }}
              className="rounded-xl p-6 text-center transition-smooth hover:bg-background hover:shadow-lg"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary transition-smooth hover:scale-110 hover:shadow-lg hover:shadow-primary/50">
                <step.icon className="h-8 w-8 text-primary-foreground transition-smooth" />
              </div>
              <div className="mb-2 text-sm font-bold text-primary transition-smooth">Paso {index + 1}</div>
              <h3 className="mb-2 text-lg font-semibold transition-smooth">{step.title}</h3>
              <p className="text-sm text-muted-foreground transition-smooth">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
