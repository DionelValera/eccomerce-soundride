import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/car-interior-dashboard-audio-system-dark.jpg')] bg-cover bg-center opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />

      <div className="container relative mx-auto px-4 py-24 md:py-32 lg:py-40">
        <div className="max-w-2xl animate-slide-up-fade">
          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl transition-smooth">
            Mejora el sonido de tu vehículo
          </h1>
          <p className="mt-6 text-lg text-muted-foreground md:text-xl transition-smooth">
            Equipos de audio especializados para tu carro. Parlantes, amplificadores, subwoofers y más. Envíos a USA y
            Venezuela.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href="/tienda">
              <Button size="lg" className="w-full gap-2 sm:w-auto transition-smooth hover:shadow-lg hover:shadow-primary/50">
                Ver productos
                <ArrowRight className="h-4 w-4 transition-smooth group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/como-comprar">
              <Button size="lg" variant="outline" className="w-full sm:w-auto transition-smooth hover:bg-primary hover:shadow-lg hover:shadow-primary/50  hover:border-primary hover:text-white bg-black bg-opacity-30">
                Cómo comprar
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
