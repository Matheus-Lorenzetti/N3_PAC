import { LogInIcon } from "lucide-react"
import { Link } from "react-router"

import { Button } from "@/components/ui/button"

// Quem abre o sistema sem login (ex.: QR Code do banner do TCC) vê o vídeo do
// escritório e do motorista lado a lado e o botão para entrar
export function DemonstracaoPage() {
  return (
    <main className="mx-auto flex min-h-svh max-w-6xl flex-col items-center justify-center gap-6 p-4">
      <div className="flex flex-col gap-1 text-center">
        <h1 className="text-xl font-semibold text-balance sm:text-2xl">
          Sistema Inteligente de Kanban para Gerenciamento Logístico
        </h1>
        <p className="text-sm text-muted-foreground">
          Transmas Encomendas e Transportes · o escritório e o motorista em
          tempo real
        </p>
      </div>
      <video
        src="/demonstracao.mp4"
        poster="/demonstracao-capa.jpg"
        aria-label="Demonstração: o escritório lança uma coleta e ela chega na hora no celular do motorista"
        autoPlay
        muted
        loop
        playsInline
        controls
        className="w-full rounded-lg border shadow-lg"
      />
      <Button size="lg" render={<Link to="/login" />} nativeButton={false}>
        <LogInIcon data-icon="inline-start" />
        Entrar no sistema
      </Button>
    </main>
  )
}
