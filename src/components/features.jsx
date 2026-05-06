import {
  Wrench,
  Droplets,
  Flame,
  Clock,
  ShieldCheck,
  Banknote,
} from 'lucide-react';

const features = [
  {
    icon: Wrench,
    title: 'Reparaciones de plomería',
    description:
      'Solución de pérdidas, cañerías tapadas y problemas en baños y cocinas.',
  },
  {
    icon: Droplets,
    title: 'Instalaciones de agua',
    description:
      'Colocación de griferías, duchas, sanitarios y sistemas de agua.',
  },
  {
    icon: Flame,
    title: 'Trabajos de gas',
    description:
      'Instalación y reparación de calefones, estufas y termotanques.',
  },
  {
    icon: Clock,
    title: 'Atención inmediata',
    description: 'Respuesta rápida y asistencia en el día para urgencias.',
  },
  {
    icon: ShieldCheck,
    title: 'Trabajo garantizado',
    description:
      'Soluciones duraderas con materiales de calidad y experiencia comprobada.',
  },
  {
    icon: Banknote,
    title: 'Precios claros',
    description: 'Presupuesto sin compromiso y sin costos ocultos.',
  },
];

const Features = () => {
  return (
    <div id="servicios" className="px-6 py-20">
      <h2 className="mx-auto max-w-3xl text-center font-medium text-4xl tracking-[-0.045em] sm:text-[2.75rem]">
        Servicios de plomería y gas
      </h2>
      <p className="mt-3 text-pretty text-center text-lg text-muted-foreground tracking-[-0.01em] sm:text-2xl">
        Soluciones rápidas, seguras y con atención personalizada
      </p>

      <div className="mx-auto mt-10 grid max-w-(--breakpoint-lg) gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <div
            className="flex flex-col rounded-xl border bg-card p-6 hover:shadow-lg transition-shadow"
            key={feature.title}
          >
            <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-muted">
              <feature.icon className="size-5" />
            </div>

            <span className="font-medium text-lg">{feature.title}</span>

            <p className="mt-1 text-[15px] text-foreground/80">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
