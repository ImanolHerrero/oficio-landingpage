import { Separator } from '@/components/ui/separator';

const footerSections = [
  {
    title: 'Servicios',
    links: [
      { title: 'Pérdidas de agua', href: '#servicios' },
      { title: 'Destapaciones', href: '#servicios' },
      { title: 'Instalaciones', href: '#servicios' },
      { title: 'Cañerías', href: '#servicios' },
      { title: 'Termotanques', href: '#servicios' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { title: 'Sobre nosotros', href: '#about' },
      { title: 'Reseñas', href: '#reseñas' },
      { title: 'Contacto', href: '#contacto' },
    ],
  },
  {
    title: 'Contacto',
    links: [
      { title: 'WhatsApp', href: 'https://wa.me/TUNUMERO' },
      { title: 'Llamar', href: 'tel:TUNUMERO' },
      { title: 'Ubicación', href: '#' },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-6xl">
        {/* LINKS */}
        <div className="grid grid-cols-2 gap-8 px-6 py-12 md:grid-cols-3">
          {footerSections.map(({ title, links }) => (
            <div key={title}>
              <h6 className="font-semibold">{title}</h6>

              <ul className="mt-4 space-y-3">
                {links.map(({ title, href }) => (
                  <li key={title}>
                    <a
                      href={href}
                      className="text-muted-foreground hover:text-black transition"
                    >
                      {title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator />

        {/* BOTTOM */}
        <div className="flex flex-col items-center justify-between gap-4 px-6 py-6 md:flex-row">
          {/* LOGO SIMPLE (podés cambiarlo después) */}
          <span className="font-semibold text-lg">Plomería San Justo</span>

          {/* COPYRIGHT */}
          <span className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} Plomería San Justo. Todos los derechos
            reservados.
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
