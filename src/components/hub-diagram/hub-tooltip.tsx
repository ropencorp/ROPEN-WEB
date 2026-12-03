"use client";

import { useLayoutEffect, useRef, useState } from "react";

type HubTooltipProps = {
  label: string;
  flow: string;
  /** Texto de la acción del clic; si no hay, no se muestra la línea */
  action?: string;
  /** Punto de anclaje dentro del contenedor del diagrama */
  x: number;
  y: number;
  /** "above": arriba del punto; "below": debajo */
  placement: "above" | "below";
  containerWidth: number;
};

/** Tooltip del diagrama: qué sistema es, qué dato viaja y qué hace el clic. */
export default function HubTooltip({
  label,
  flow,
  action,
  x,
  y,
  placement,
  containerWidth,
}: HubTooltipProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const left = Math.max(8, Math.min(containerWidth - w - 8, x - w / 2));
    const top = placement === "above" ? Math.max(4, y - h - 8) : y + 8;
    setPos({ left, top });
  }, [x, y, placement, containerWidth, label, action]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute z-[3] max-w-[230px] rounded-[10px] border border-[#2a4568] bg-[rgba(6,14,28,.94)] px-3 py-2.5 text-[13px] text-[#c9d8ea] shadow-[0_10px_30px_rgba(0,0,0,.4)]"
      style={pos ? { left: pos.left, top: pos.top } : { left: 0, top: 0, visibility: "hidden" }}
    >
      <b className="block text-sm text-white">{label}</b>
      <span>{flow}</span>
      {action && <span className="mt-1 block text-teal">{action}</span>}
    </div>
  );
}
