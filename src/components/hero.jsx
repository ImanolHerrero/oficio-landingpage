import { Phone, MessageCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center justify-center px-6"
    >
      {/* BACKGROUND (FIX REAL) */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1745571479558-9e4bdb6ac59f?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        {/* overlay */}
        <div className="absolute inset-0 bg-black/60" />

        {/* gradiente */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
      </div>

      {/* CONTENIDO */}
      <div className="relative z-10 isolate max-w-3xl text-center text-white">
        <Badge className="rounded-full bg-white/10 py-1 backdrop-blur-md border border-white/20">
          Servicio 24hs · Atención inmediata
        </Badge>

        <h1 className="mx-auto mt-6 max-w-xl font-bold text-4xl tracking-tight sm:text-5xl md:text-6xl uppercase">
          Plomero y Gasista matriculado
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-white/80 text-lg md:text-xl">
          Reparaciones, destapaciones e instalaciones con atención inmediata.
          Trabajos garantizados con +10 años de experiencia.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="https://wa.me/TUNUMERO">
            <Button
              className="rounded-full bg-green-500 hover:bg-green-600 text-white"
              size="lg"
            >
              <MessageCircle className="mr-2 size-5" />
              WhatsApp
            </Button>
          </a>

          <a href="tel:TUNUMERO">
            <Button
              className="rounded-full border-white/30 text-primary  hover:bg-white/50"
              size="lg"
              variant="outline"
            >
              <Phone className="mr-2 size-5" />
              Llamar ahora
            </Button>
          </a>
        </div>

        <p className="mt-6 text-sm text-white/70">
          ⭐ 4.8 en Google · +100 clientes satisfechos
        </p>
      </div>
    </section>
  );
}
