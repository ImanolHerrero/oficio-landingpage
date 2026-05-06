import { StarIcon } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

const testimonials = [
  {
    id: 1,
    name: 'Sandy Cerdeira',
    company: 'Cliente',
    testimonial:
      'Leandro arregló perfectamente el calefón. No teníamos buena presión de agua caliente y lo solucionó rápido. Muy recomendable, vino enseguida.',
  },
  {
    id: 2,
    name: 'Marcelo',
    company: 'Cliente',
    testimonial:
      'Un capo. Cumple, no te deja plantado, trabaja rápido y bien. Además cobra lo justo. Totalmente recomendable.',
  },
  {
    id: 3,
    name: 'Silvina Inés Rodriguez',
    company: 'Cliente',
    testimonial:
      'Buscaba alguien responsable y lo encontré. Arregló la estufa perfecto y cumplió con todo. Muy profesional.',
  },
  {
    id: 4,
    name: 'Paola Pizzo',
    company: 'Cliente',
    testimonial: 'Muy bueno, sabe muchísimo. Lo recomiendo sin dudas.',
  },
  {
    id: 5,
    name: 'Vero Lis',
    company: 'Cliente',
    testimonial:
      'Súper amable, resolutivo y económico. Lo recomiendo totalmente.',
  },
  {
    id: 6,
    name: 'David D’Ambrosio',
    company: 'Cliente',
    testimonial:
      'Excelente plomero. Me arregló unas cañerías y quedaron perfectas. Muy responsable.',
  },
  {
    id: 7,
    name: 'Julieta Amadeo',
    company: 'Cliente',
    testimonial:
      'Excelente atención. Me solucionó dos problemas con muy buena predisposición.',
  },
  {
    id: 8,
    name: 'Sergio Rivero',
    company: 'Cliente',
    testimonial: 'Solución rápida y todo excelente.',
  },
];

const Testimonials = () => (
  <div id="reseñas" className="px-6 py-20">
    <div>
      <h2 className="text-center font-medium text-4xl tracking-[-0.04em] md:text-[2.75rem]">
        Clientes satisfechos
      </h2>
      <p className="mt-4 text-center text-muted-foreground text-xl tracking-[-0.015em] md:text-2xl">
        Opiniones reales de quienes ya confiaron en el servicio
      </p>
      <div className="mx-auto mt-8 w-full max-w-(--breakpoint-xl) sm:mt-14 lg:mt-16">
        <div className="grid grid-cols-1 overflow-hidden md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              className={cn(
                'relative flex flex-col px-6 py-10',
                "before:absolute before:inset-0 before:-m-px before:border-border before:border-r before:border-b before:border-dashed before:content-['']"
              )}
              key={testimonial.id}
            >
              <div className="flex items-center justify-center gap-1">
                <StarIcon className="h-6 w-6 fill-yellow-500 stroke-yellow-500" />
                <StarIcon className="h-6 w-6 fill-yellow-500 stroke-yellow-500" />
                <StarIcon className="h-6 w-6 fill-yellow-500 stroke-yellow-500" />
                <StarIcon className="h-6 w-6 fill-yellow-500 stroke-yellow-500" />
                <StarIcon className="h-6 w-6 fill-yellow-500 stroke-yellow-500" />
              </div>
              <p className="my-6 max-w-md text-pretty text-center text-[17px]">
                {testimonial.testimonial}
              </p>
              <div className="mt-auto flex items-center justify-center gap-3">
                <Avatar className="size-9">
                  <AvatarFallback className="bg-primary font-medium text-primary-foreground text-xl">
                    {testimonial.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{testimonial.name}</p>
                  <p className="text-muted-foreground text-sm">
                    {testimonial.company}
                  </p>
                  <p className="text-muted-foreground text-sm">
                    {testimonial.designation}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Testimonials;
