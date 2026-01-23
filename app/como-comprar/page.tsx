import { Search, ShoppingCart, MessageCircle, Truck, CreditCard, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const steps = [
  {
    icon: Search,
    title: "1. Explora el catálogo",
    description:
      "Navega por nuestras categorías y encuentra los productos que necesitas. Puedes filtrar por tipo y precio.",
  },
  {
    icon: ShoppingCart,
    title: "2. Agrega al carrito",
    description:
      "Selecciona los productos que deseas y agrégalos a tu carrito. Puedes agregar varios productos antes de continuar.",
  },
  {
    icon: MessageCircle,
    title: "3. Envía tu pedido",
    description:
      "Cuando estés listo, haz clic en 'Finalizar pedido por WhatsApp'. Te contactaremos para confirmar disponibilidad y detalles.",
  },
  {
    icon: CreditCard,
    title: "4. Coordina el pago",
    description:
      "Aceptamos diferentes métodos de pago según tu ubicación. Te daremos todas las opciones disponibles por WhatsApp.",
  },
  {
    icon: Truck,
    title: "5. Recibe tu pedido",
    description:
      "Coordinamos el envío a tu ubicación en USA o Venezuela. Te mantendremos informado del estado de tu pedido.",
  },
]

export default function ComoComprarPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-4 text-center text-3xl font-bold md:text-4xl">Cómo comprar</h1>
        <p className="mb-12 text-center text-muted-foreground">
          Comprar en SoundRide es fácil y seguro. Sigue estos simples pasos.
        </p>

        <div className="space-y-8">
          {steps.map((step) => (
            <div key={step.title} className="flex gap-6 rounded-xl border border-border bg-card p-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary">
                <step.icon className="h-7 w-7 text-primary-foreground" />
              </div>
              <div>
                <h3 className="mb-2 text-lg font-semibold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-xl bg-primary/10 p-8 text-center">
          <CheckCircle className="mx-auto mb-4 h-12 w-12 text-primary" />
          <h2 className="mb-2 text-xl font-bold">¿Listo para empezar?</h2>
          <p className="mb-6 text-muted-foreground">
            Explora nuestro catálogo y encuentra el equipo perfecto para tu vehículo.
          </p>
          <Link href="/tienda">
            <Button size="lg">Ver productos</Button>
          </Link>
        </div>

        <div className="mt-12 rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 text-lg font-semibold">Preguntas frecuentes</h3>
          <div className="space-y-4">
            <div>
              <h4 className="font-medium">¿Por qué no puedo pagar en línea?</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                Preferimos coordinar los pagos personalmente para ofrecerte las mejores opciones según tu ubicación y
                asegurarnos de que todo esté claro antes de procesar tu pedido.
              </p>
            </div>
            <div>
              <h4 className="font-medium">¿Cuánto tarda el envío?</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                Los tiempos varían según tu ubicación. En USA generalmente 3-7 días. Para Venezuela, te damos los
                detalles al momento de coordinar.
              </p>
            </div>
            <div>
              <h4 className="font-medium">¿Los precios son finales?</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                Los precios mostrados son referenciales. El monto final incluye disponibilidad actual y costos de envío,
                que confirmamos por WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
