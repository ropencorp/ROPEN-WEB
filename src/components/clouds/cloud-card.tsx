"use client";

import { useEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import type { Cloud } from "@/data/clouds";

type Props = {
  cloud: Cloud;
  /** Inclinación 3D: solo con mouse y sin movimiento reducido. */
  tilt: boolean;
  onOpen: (cloud: Cloud) => void;
};

/**
 * Tarjeta de la grilla de nubes. Un brillo del color de la nube sigue al puntero
 * y, si corresponde, la tarjeta se inclina en 3D. Abre la ventana de la nube.
 */
export default function CloudCard({ cloud, tilt, onOpen }: Props) {
  const ref = useRef<HTMLButtonElement>(null);

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    if (tilt && e.pointerType === "mouse") {
      el.style.transform = `rotateX(${(0.5 - py) * 10}deg) rotateY(${(px - 0.5) * 12}deg) translateZ(6px)`;
    }
  };

  // Si se apaga la inclinación (p. ej. se activa el movimiento reducido), la tarjeta vuelve a plano.
  useEffect(() => {
    if (!tilt && ref.current) ref.current.style.transform = "";
  }, [tilt]);

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => onOpen(cloud)}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-haspopup="dialog"
      style={{ "--c": cloud.color } as CSSProperties}
      className="group relative flex flex-col items-start rounded-[14px] border border-[rgba(120,160,210,.18)] bg-[rgba(14,26,46,.62)] p-[22px] text-left text-white backdrop-blur-[6px] [transition:transform_.15s_ease-out,box-shadow_.25s,border-color_.25s] [transform-style:preserve-3d] hover:border-[color-mix(in_srgb,var(--c)_70%,transparent)] hover:shadow-[0_0_32px_color-mix(in_srgb,var(--c)_35%,transparent)] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[14px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(240px circle at var(--mx,50%) var(--my,50%), color-mix(in srgb, var(--c) 22%, transparent), transparent 65%)",
        }}
      />
      <h3 className="relative flex items-center gap-2.5 text-[17px]">
        <i aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--c)]" />
        {cloud.name}
      </h3>
      <p className="relative mt-2 text-[15px] text-[#9fb0c6]">{cloud.summary}</p>
      <span className="relative mt-auto block pt-3 text-sm font-semibold text-blue">Ver en detalle →</span>
    </button>
  );
}
