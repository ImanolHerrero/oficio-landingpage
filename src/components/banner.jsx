export default function Banner() {
  return (
    <div className="flex min-h-10 flex-wrap items-center justify-center bg-primary px-3 py-2 text-center text-primary-foreground text-sm">
      <span>¿Necesitás un plomero ahora?</span>
      <div>
        <a className="mx-1 underline underline-offset-2" href="tel:TUNUMERO">
          Llamá al 11-XXXX-XXXX
        </a>
        <span> · Atención inmediata</span>
      </div>
    </div>
  );
}
