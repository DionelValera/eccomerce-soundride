import { MessageCircle, Mail, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ContactoPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="mb-4 text-3xl font-bold md:text-4xl">Contacto</h1>
        <p className="mb-12 text-muted-foreground">
          ¿Tienes preguntas? Estamos aquí para ayudarte. La forma más rápida de contactarnos es por WhatsApp.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-8">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366]">
              <MessageCircle className="h-7 w-7 text-white" />
            </div>
            <h2 className="mb-2 text-xl font-semibold">WhatsApp</h2>
            <p className="mb-4 text-muted-foreground">La forma más rápida de contactarnos</p>
            <a href="https://wa.me/+584125476512" target="_blank" rel="noopener noreferrer">
              <Button className="w-full bg-[#25D366] hover:bg-[#20BD5A]">Enviar mensaje</Button>
            </a>
          </div>

          <div className="rounded-xl border border-border bg-card p-8">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
              <Mail className="h-7 w-7" />
            </div>
            <h2 className="mb-2 text-xl font-semibold">Email</h2>
            <p className="mb-4 text-muted-foreground">Para consultas detalladas</p>
            <a href="mailto:info@soundride.com">
              <Button variant="outline" className="w-full bg-transparent">
                info@soundride.com
              </Button>
            </a>
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-border bg-card p-8">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
            <Clock className="h-7 w-7" />
          </div>
          <h2 className="mb-2 text-xl font-semibold">Horario de atención</h2>
          <p className="text-muted-foreground">Lunes a Viernes: 9:00 AM - 6:00 PM (EST)</p>
          <p className="text-muted-foreground">Sábados: 10:00 AM - 2:00 PM (EST)</p>
          <p className="mt-4 text-sm text-muted-foreground">
            Los mensajes fuera de horario serán respondidos al siguiente día hábil.
          </p>
        </div>
      </div>
    </div>
  )
}
