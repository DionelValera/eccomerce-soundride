import { Suspense } from "react"
import { TiendaContent } from "@/components/tienda-content"

function TiendaLoading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="animate-pulse">
        <div className="mb-8 h-10 w-32 rounded bg-secondary" />
        <div className="mb-8 flex gap-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-8 w-20 rounded bg-secondary" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="aspect-square rounded-xl bg-secondary" />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function TiendaPage() {
  return (
    <Suspense fallback={<TiendaLoading />}>
      <TiendaContent />
    </Suspense>
  )
}
