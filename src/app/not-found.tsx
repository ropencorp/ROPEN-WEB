import Link from "next/link";

// El fondo de estrellas viene del layout raíz.
export default function NotFoundPage() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-teal">
        Error 404
      </p>
      <h1 className="max-w-[16ch] bg-gradient-to-b from-white from-40% to-mist bg-clip-text text-[clamp(38px,6vw,68px)] leading-[1.05] text-transparent">
        Esta página no existe
      </h1>
      <p className="max-w-[46ch] text-muted-foreground">
        Puede que el enlace esté mal escrito o que la página se haya movido.
      </p>
      <Link
        href="/"
        className="mt-2 rounded-lg bg-teal px-5 py-3 font-semibold text-primary-foreground transition hover:-translate-y-px hover:shadow-[0_0_0_1px_hsl(var(--teal)),0_0_28px_hsl(var(--teal)/0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        Volver al inicio
      </Link>
    </main>
  );
}
