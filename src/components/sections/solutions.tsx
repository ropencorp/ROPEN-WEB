"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { cloudList, getCloud, type CloudId } from "@/data/clouds";
import { pillars } from "@/data/pillars";
import { registerCloudOpener } from "@/lib/hub-actions";
import CloudCard from "../clouds/cloud-card";
import CloudDialog from "../clouds/cloud-dialog";

/** #soluciones: los tres frentes, la grilla de nubes y la ventana de cada una. */
export default function SolutionsSection() {
  const [openId, setOpenId] = useState<CloudId | null>(null);
  // Inclinación 3D solo con mouse y sin movimiento reducido; se actualiza si cambia la preferencia.
  const [tilt, setTilt] = useState(false);
  // Elemento que abrió la ventana (tarjeta o nodo del diagrama), para devolverle el foco.
  const opener = useRef<HTMLElement | SVGElement | null>(null);

  const openCloud = useCallback((id: CloudId) => {
    const el = document.activeElement;
    opener.current = el instanceof HTMLElement || el instanceof SVGElement ? el : null;
    setOpenId(id);
  }, []);

  useEffect(() => {
    const mq = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    const sync = () => setTilt(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // El HubDiagram del hero abre las ventanas a través de este manejador.
  useEffect(() => registerCloudOpener(openCloud), [openCloud]);

  return (
    <section
      id="soluciones"
      className="px-[max(5vw,16px)] py-[clamp(40px,6vw,88px)] text-white"
    >
      <div className="mx-auto max-w-[1240px]">
        <h2 className="max-w-[20ch] bg-gradient-to-b from-white from-30% to-[#9fb6d3] bg-clip-text text-[clamp(30px,3.6vw,44px)] leading-[1.05] text-transparent">
          Tres frentes, un mismo proyecto
        </h2>
        <p className="mt-3.5 max-w-[60ch] text-[17px] text-[#b8c9de]">
          La mayoría de las empresas tiene el CRM por un lado, el ERP por otro y la IA en pruebas.
          Nosotros los diseñamos juntos desde el primer día.
        </p>

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="border-t-4 border-[var(--c)] pt-[18px]"
              style={{ "--c": p.color } as CSSProperties}
            >
              <h3 className="text-xl">{p.title}</h3>
              <ul className="mt-3 list-disc pl-[18px] text-[#9fb0c6]">
                {p.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-[34px] grid gap-3.5 md:grid-cols-2 xl:grid-cols-5 [perspective:900px]">
          {cloudList.map((cloud) => (
            <CloudCard
              key={cloud.id}
              cloud={cloud}
              tilt={tilt}
              onOpen={(c) => openCloud(c.id)}
            />
          ))}
        </div>
      </div>

      <CloudDialog
        cloud={openId ? getCloud(openId) : null}
        onClose={() => setOpenId(null)}
        returnFocus={opener}
      />
    </section>
  );
}
