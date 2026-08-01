import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Blog | ROPENCORP",
};

function Page() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">
        Blog
      </p>
      <h1 className="text-5xl font-bold text-foreground sm:text-7xl">
        Próximamente
      </h1>
      <p className="mt-6 max-w-md text-muted-foreground">
        Estamos preparando contenido sobre Salesforce, implementaciones y
        casos de éxito. Volvé pronto.
      </p>
      <Link href="/" className="mt-8">
        <Button variant="outline">Volver al inicio</Button>
      </Link>
    </main>
  );
}

export default Page;
