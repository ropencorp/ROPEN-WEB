"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type RefObject } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useLenis } from "@/lib/lenis";
import { cn } from "@/lib/utils";
import type { Cloud } from "@/data/clouds";
import { clientLogos, type ClientLogo } from "@/data/clients";
import { logoHoverCard, logoRestFilter } from "@/components/clients/logo-classes";
import { HubArt, MockArt, StepsArt } from "./cloud-art";

type Props = {
  cloud: Cloud | null;
  onClose: () => void;
  /** Adónde vuelve el foco al cerrar: la tarjeta o el nodo del diagrama que la abrió. */
  returnFocus: RefObject<HTMLElement | SVGElement | null>;
};

const listFormat = new Intl.ListFormat("es", { style: "long", type: "conjunction" });

const SOFT = "text-[#9fb0c6]";
const LINE = "border-[rgba(120,160,210,.18)]";

/**
 * Ventana de detalle de una nube: cabecera con su color, clientes reales (si hay)
 * y un carrusel de tres diapositivas. Radix se encarga del foco, de Escape y del
 * clic afuera; el carrusel usa scroll-snap, así que también se desliza con el dedo.
 */
export default function CloudDialog({ cloud, onClose, returnFocus }: Props) {
  const lenis = useLenis();

  // Lenis no debe mover la página de fondo mientras la ventana está abierta.
  useEffect(() => {
    if (!cloud || !lenis) return;
    lenis.stop();
    return () => lenis.start();
  }, [cloud, lenis]);

  return (
    <DialogPrimitive.Root open={!!cloud} onOpenChange={(open) => !open && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-[rgba(5,12,24,.7)] p-4 backdrop-blur-[3px] motion-safe:animate-[rc-fade_.2s_ease-out]">
          {cloud && (
            <CloudDialogContent key={cloud.id} cloud={cloud} returnFocus={returnFocus} />
          )}
        </DialogPrimitive.Overlay>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

function CloudDialogContent({
  cloud,
  returnFocus,
}: {
  cloud: Cloud;
  returnFocus: RefObject<HTMLElement | SVGElement | null>;
}) {
  const reduced = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const clients = cloud.clients
    .map((name) => clientLogos.find((logo) => logo.name === name))
    .filter((logo): logo is ClientLogo => logo !== undefined);

  const slides = [
    {
      kicker: "Qué resuelve",
      title: cloud.name,
      text: cloud.summary,
      art: <MockArt kind={cloud.art} color={cloud.color} label={`Esquema de ${cloud.name}`} />,
    },
    {
      kicker: "Cómo lo implementamos",
      title: cloud.steps.join(" → "),
      text: cloud.approach,
      art: <StepsArt color={cloud.color} steps={cloud.steps} />,
    },
    {
      kicker: "Con qué se conecta",
      title: "Integraciones habituales",
      text: `La conectamos con ${listFormat.format(cloud.integrations)} para que los datos no se carguen dos veces.`,
      art: <HubArt color={cloud.color} name={cloud.name} items={cloud.integrations} />,
    },
  ];

  const last = slides.length - 1;

  const show = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(last, i));
    el.scrollTo({ left: el.clientWidth * next, behavior: reduced ? "auto" : "smooth" });
    setCurrent(next);
  };

  // Sincroniza el punto activo cuando se desliza con el dedo o el trackpad.
  const onScroll = () => {
    const el = track.current;
    if (!el || !el.clientWidth) return;
    setCurrent(Math.round(el.scrollLeft / el.clientWidth));
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      show(current + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      show(current - 1);
    }
  };

  const ctlBtn = cn(
    "grid h-[42px] w-[42px] place-items-center rounded-full border bg-[#04070e] text-lg transition-colors hover:border-[var(--dc)] aria-disabled:cursor-default aria-disabled:opacity-40 aria-disabled:hover:border-[rgba(120,160,210,.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal",
    LINE
  );

  return (
    <DialogPrimitive.Content
      data-lenis-prevent
      aria-describedby={undefined}
      onKeyDown={onKeyDown}
      onCloseAutoFocus={(e) => {
        e.preventDefault();
        returnFocus.current?.focus({ preventScroll: true });
      }}
      style={{ "--dc": cloud.color } as CSSProperties}
      className="relative max-h-[calc(100svh-32px)] w-[min(920px,calc(100vw-32px))] overflow-auto rounded-[18px] bg-[#04070e] text-[#eaf1fa] shadow-[0_30px_80px_rgba(0,0,0,.45)] outline-none motion-safe:animate-[rc-pop_.28s_cubic-bezier(.2,.8,.3,1.2)]"
    >
      <div className="flex items-center gap-3.5 bg-[var(--dc)] px-6 py-[22px] text-white">
        <DialogPrimitive.Title className="mr-auto font-heading text-[22px] font-bold leading-tight sm:text-[28px]">
          {cloud.name}
        </DialogPrimitive.Title>
        <DialogPrimitive.Close
          aria-label="Cerrar"
          className="grid h-10 w-10 place-items-center rounded-full bg-white/[.18] transition-colors hover:bg-white/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="h-5 w-5" />
        </DialogPrimitive.Close>
      </div>

      {clients.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 px-6 pt-4">
          <span className={cn("mr-1 text-sm", SOFT)}>Lo implementamos en</span>
          {clients.map((logo, i) => (
            <span
              key={logo.name}
              className={cn(
                "group inline-flex h-11 items-center rounded-full border bg-[rgba(14,26,46,.62)] px-4 transition duration-200 hover:-translate-y-0.5 hover:border-[var(--dc)] motion-safe:animate-[rc-rise_.4s_both]",
                LINE,
                logoHoverCard[logo.hoverCard]
              )}
              style={{ animationDelay: `${i * 90}ms` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- sitio exportado estático, imágenes sin optimizar */}
              <img
                src={logo.src}
                alt={logo.name}
                title={logo.name}
                draggable={false}
                className={cn(
                  "h-6 w-auto max-w-[120px] object-contain opacity-80 transition duration-300 group-hover:opacity-100",
                  logoRestFilter[logo.treatment]
                )}
              />
            </span>
          ))}
        </div>
      )}

      <div
        ref={track}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s, i) => (
          <section
            key={s.kicker}
            aria-roledescription="diapositiva"
            aria-label={`${i + 1} de ${slides.length}: ${s.kicker}`}
            aria-hidden={i !== current}
            className="grid flex-[0_0_100%] snap-start items-center gap-6 px-6 py-[22px] md:grid-cols-[1.1fr_1fr]"
          >
            {s.art}
            <div>
              <span className={cn("text-sm", SOFT)}>{s.kicker}</span>
              <h4 className="mb-2.5 mt-1.5 text-2xl font-bold leading-[1.1]">{s.title}</h4>
              <p className={SOFT}>{s.text}</p>
            </div>
          </section>
        ))}
      </div>

      <div className="flex items-center gap-2.5 px-6 pb-[22px]">
        <button
          type="button"
          aria-label="Diapositiva anterior"
          onClick={() => show(current - 1)}
          aria-disabled={current === 0}
          className={ctlBtn}
        >
          ←
        </button>
        <div className="mx-auto flex gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.kicker}
              type="button"
              aria-label={`Ir a ${s.kicker}`}
              aria-current={i === current ? "step" : undefined}
              onClick={() => show(i)}
              className="grid h-6 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
            >
              <i
                className={cn(
                  "block h-2 rounded-full transition-[width,background-color] duration-200",
                  i === current ? "w-6 bg-[var(--dc)]" : "w-2 bg-[rgba(120,160,210,.18)]"
                )}
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          aria-label="Diapositiva siguiente"
          onClick={() => show(current + 1)}
          aria-disabled={current === last}
          className={ctlBtn}
        >
          →
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        {`Diapositiva ${current + 1} de ${slides.length}: ${slides[current].kicker}`}
      </p>
    </DialogPrimitive.Content>
  );
}
