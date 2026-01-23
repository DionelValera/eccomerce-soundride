"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/+584125476512"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 animate-float"
    >
      <Button
        size="lg"
        className="h-14 w-14 rounded-full bg-[#25D366] p-0 shadow-lg transition-smooth hover:bg-[#20BD5A] hover:shadow-xl hover:shadow-[#25D366]/50 hover:scale-110 active:scale-95"
      >
        <MessageCircle className="h-7 w-7 text-white transition-smooth" />
      </Button>
    </a>
  )
}
