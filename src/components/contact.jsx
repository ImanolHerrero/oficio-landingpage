import { MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';

const Contact = () => (
  <div
    id="contacto"
    className="flex items-center justify-center py-20 bg-gray-50"
  >
    <div className="text-center max-w-6xl w-full px-6">
      <span className="text-sm uppercase tracking-wide text-muted-foreground">
        Contacto
      </span>

      <h2 className="mt-3 text-4xl font-bold tracking-tight">Hablemos</h2>

      <p className="mt-3 text-lg text-muted-foreground">
        Atención rápida en San Justo y alrededores
      </p>

      <div className="grid gap-12 mt-16 md:grid-cols-3">
        {/* EMAIL (opcional) */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <MailIcon />
          </div>

          <h3 className="mt-4 text-lg font-semibold">Email</h3>

          <p className="text-muted-foreground text-sm mt-1">
            Consultas generales
          </p>

          <a
            href="mailto:email@ejemplo.com"
            className="mt-3 text-primary font-medium hover:underline"
          >
            email@ejemplo.com
          </a>
        </div>

        {/* UBICACIÓN */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <MapPinIcon />
          </div>

          <h3 className="mt-4 text-lg font-semibold">Zona de trabajo</h3>

          <p className="text-muted-foreground text-sm mt-1">
            Servicio a domicilio
          </p>

          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 text-primary font-medium hover:underline"
          >
            San Justo y alrededores
          </a>
        </div>

        {/* TELÉFONO (EL MÁS IMPORTANTE) */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
            <PhoneIcon />
          </div>

          <h3 className="mt-4 text-lg font-semibold">Teléfono</h3>

          <p className="text-muted-foreground text-sm mt-1">
            Atención inmediata
          </p>

          <a
            href="tel:TUNUMERO"
            className="mt-3 text-primary font-medium hover:underline"
          >
            +54 11 XXXX-XXXX
          </a>

          {/* CTA fuerte */}
          <a
            href="https://wa.me/TUNUMERO"
            className="mt-4 inline-block bg-green-500 text-white px-4 py-2 rounded-lg shadow hover:scale-105 transition"
          >
            Escribir por WhatsApp
          </a>
        </div>
      </div>
    </div>
  </div>
);

export default Contact;
