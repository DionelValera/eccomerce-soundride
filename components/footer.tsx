import Link from "next/link"
import { MessageCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card transition-smooth animate-fade-in">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="animate-slide-in-left">
            <div className="flex items-center gap-2 transition-smooth hover:opacity-80">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary transition-smooth hover:shadow-lg hover:shadow-primary/50">
                <span className="text-lg font-bold text-primary-foreground">S</span>
              </div>
              <span className="text-xl font-bold transition-smooth">SoundRide</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground transition-smooth">
              Equipos de audio especializados para tu vehículo. USA y Venezuela.
            </p>
          </div>

          <div style={{ animation: "slideInFromLeft 0.5s ease-out 0.1s both" }}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground transition-smooth">
              Navegación
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-foreground transition-smooth hover:text-primary hover:translate-x-1 inline-block">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/tienda" className="text-sm text-foreground transition-smooth hover:text-primary hover:translate-x-1 inline-block">
                  Tienda
                </Link>
              </li>
              <li>
                <Link href="/como-comprar" className="text-sm text-foreground transition-smooth hover:text-primary hover:translate-x-1 inline-block">
                  Cómo comprar
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="text-sm text-foreground transition-smooth hover:text-primary hover:translate-x-1 inline-block">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div style={{ animation: "slideInFromLeft 0.5s ease-out 0.2s both" }}>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground transition-smooth">
              Contacto
            </h3>
            <a
              href="https://wa.me/+584125476512"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-foreground transition-smooth hover:text-primary hover:scale-105"
            >
              <MessageCircle className="h-4 w-4 transition-smooth hover:rotate-12" />
              WhatsApp
            </a>
            <p className="mt-4 rounded-lg bg-secondary p-3 text-xs text-muted-foreground transition-smooth hover:bg-primary/20">
              Las compras se concretan vía WhatsApp. No procesamos pagos en línea.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center text-xs text-muted-foreground transition-smooth">
          © {new Date().getFullYear()} SoundRide. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
