"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { hubAi, hubClouds, hubErps, type HubNode } from "@/data/hub";
import { isTargetAvailable, runTarget } from "@/lib/hub-actions";
import { useScrollToSection } from "@/hooks/use-scroll-to-section";
import HubTooltip from "./hub-tooltip";

type PlacedNode = HubNode & {
  id: string;
  /** Rectángulo del nodo */
  rx: number;
  ry: number;
  /** Curva hacia Salesforce */
  d: string;
  /** Anclaje del tooltip */
  tipX: number;
  tipY: number;
  placement: "above" | "below";
  delay: number;
};

const NODE_H = 34;

/** Curva Bézier horizontal entre dos puntos, igual que en el prototipo. */
const curve = (x1: number, y1: number, x2: number, y2: number) => {
  const mx = (x1 + x2) / 2;
  return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
};

/** Calcula la posición de cada nodo según el tamaño del contenedor. */
function layout(W: number, H: number) {
  const narrow = W < 620;
  const cx = W / 2;
  const cy = H * (narrow ? 0.58 : 0.6);
  const r = narrow ? 44 : 62;
  const lx = narrow ? 14 : W * 0.06;
  const rx = narrow ? W - 14 : W * 0.94;
  const nw = narrow ? 86 : 128;
  const ys = (n: number) => Array.from({ length: n }, (_, i) => H * 0.24 + i * ((H * 0.72) / (n - 1)));

  const nodes: PlacedNode[] = [];

  ys(hubClouds.length).forEach((y, i) => {
    const n = hubClouds[i];
    nodes.push({
      ...n,
      id: `cloud-${i}`,
      rx: lx,
      ry: y - NODE_H / 2,
      d: curve(lx + nw, y, cx - r, cy),
      tipX: lx + nw / 2,
      tipY: y - NODE_H / 2,
      placement: "above",
      delay: i,
    });
  });

  ys(hubErps.length).forEach((y, i) => {
    const n = hubErps[i];
    nodes.push({
      ...n,
      id: `erp-${i}`,
      rx: rx - nw,
      ry: y - NODE_H / 2,
      d: curve(rx - nw, y, cx + r, cy),
      tipX: rx - nw / 2,
      tipY: y - NODE_H / 2,
      placement: "above",
      delay: i,
    });
  });

  const topY = H * 0.06 + NODE_H / 2;
  hubAi.forEach((n, i) => {
    const x = cx + (i - 1) * (narrow ? 96 : 170);
    nodes.push({
      ...n,
      id: `ai-${i}`,
      rx: x - nw / 2,
      ry: topY - NODE_H / 2,
      d: curve(x, topY, cx, cy - r),
      tipX: x,
      tipY: topY + NODE_H / 2,
      placement: "below",
      delay: i,
    });
  });

  return { narrow, cx, cy, r, lx, rx, nw, nodes };
}

/**
 * Diagrama del hero: Salesforce al centro con nubes, ERP e IA conectados.
 * Hover o foco resalta el camino y muestra qué dato viaja; clic lleva al destino
 * (ventana de la nube o tecla del stack, ver src/lib/hub-actions.ts).
 */
export default function HubDiagram() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [activeId, setActiveId] = useState<string | null>(null);
  // Qué tipos de destino tienen adónde ir; se recalcula al entrar al diagrama.
  const [available, setAvailable] = useState({ cloud: false, stack: false });
  const reduced = useReducedMotion();
  const scrollTo = useScrollToSection();

  const checkAvailability = useCallback(
    () =>
      setAvailable({
        cloud: isTargetAvailable({ type: "cloud", cloud: "sales-cloud" }),
        stack: isTargetAvailable({ type: "stack", key: "Q" }),
      }),
    []
  );

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      setSize({ w: e.contentRect.width, h: e.contentRect.height });
    });
    ro.observe(el);
    checkAvailability();
    return () => ro.disconnect();
  }, [checkAvailability]);

  const geo = useMemo(() => (size.w ? layout(size.w, size.h) : null), [size.w, size.h]);
  const ready = geo !== null;

  // Pausa los pulsos animados cuando el diagrama no está a la vista.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || reduced) return;
    const io = new IntersectionObserver(([e]) => {
      const svg = svgRef.current;
      if (!svg) return;
      if (e.isIntersecting) svg.unpauseAnimations();
      else svg.pauseAnimations();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [reduced, ready]);

  const active = geo?.nodes.find((n) => n.id === activeId) ?? null;

  const canClick = (n: HubNode) => available[n.target.type];
  const actionText = (n: HubNode) =>
    canClick(n)
      ? n.target.type === "cloud"
        ? "Clic para ver en detalle"
        : "Clic para verlo en el stack"
      : undefined;

  const activate = (n: HubNode) => {
    // Se verifica en el momento: la sección o el manejador pueden haber aparecido después.
    if (isTargetAvailable(n.target)) runTarget(n.target, scrollTo);
  };

  const onKey = (e: KeyboardEvent, n: HubNode) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation();
      activate(n);
    }
  };

  return (
    <div
      ref={wrapRef}
      className="relative mt-7 h-[clamp(340px,42vw,470px)]"
      onPointerLeave={() => setActiveId(null)}
    >
      {geo && (
        <svg
          ref={svgRef}
          className="absolute inset-0 h-full w-full"
          role="group"
          aria-label="Mapa de integración: Salesforce al centro, conectado con las nubes, los ERP y la IA"
        >
          <defs>
            <radialGradient id="hub-core">
              <stop offset="0" stopColor="#5b8ab8" />
              <stop offset="1" stopColor="#1f3a5f" />
            </radialGradient>
          </defs>

          {geo.nodes.map((n) => {
            const on = n.id === activeId;
            const clickable = canClick(n);
            return (
              <g
                key={n.id}
                tabIndex={0}
                role={clickable ? "button" : "img"}
                aria-label={`${n.label}: ${n.flow}`}
                className={cn(
                  "outline-none transition-opacity duration-300",
                  "[&:focus-visible>rect]:stroke-white [&:focus-visible>rect]:[stroke-width:2.5]",
                  clickable ? "cursor-pointer" : "cursor-default",
                  activeId && !on && "opacity-[.22]"
                )}
                onPointerEnter={() => {
                  checkAvailability();
                  setActiveId(n.id);
                }}
                onFocus={() => {
                  checkAvailability();
                  setActiveId(n.id);
                }}
                onBlur={() => setActiveId((cur) => (cur === n.id ? null : cur))}
                onClick={() => activate(n)}
                onKeyDown={(e) => onKey(e, n)}
              >
                <path
                  d={n.d}
                  fill="none"
                  stroke={n.color}
                  strokeOpacity={on ? 1 : 0.55}
                  strokeWidth={on ? 4 : 2}
                />
                {!reduced && (
                  <circle r={4} fill={n.color}>
                    <animateMotion dur={`${3 + n.delay * 0.4}s`} repeatCount="indefinite" path={n.d} />
                  </circle>
                )}
                <rect
                  x={n.rx}
                  y={n.ry}
                  width={geo.nw}
                  height={NODE_H}
                  rx={8}
                  fill={on ? "#16325c" : "#0f2140"}
                  stroke={n.color}
                  strokeWidth={1.5}
                  style={on ? { filter: "drop-shadow(0 0 8px rgba(63,184,175,.7))" } : undefined}
                />
                <text
                  x={n.rx + geo.nw / 2}
                  y={n.ry + NODE_H / 2 + 5}
                  textAnchor="middle"
                  fill="#e8eef6"
                  fontSize={geo.narrow ? 12 : 14}
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  {n.label}
                </text>
              </g>
            );
          })}

          <g aria-hidden="true">
            <circle cx={geo.cx} cy={geo.cy} r={geo.r + 14} fill="#3fb8af" opacity={0.12} />
            <circle cx={geo.cx} cy={geo.cy} r={geo.r} fill="url(#hub-core)" />
            <text
              x={geo.cx}
              y={geo.cy + 5}
              textAnchor="middle"
              fill="#fff"
              fontWeight={700}
              fontSize={geo.narrow ? 13 : 17}
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              Salesforce
            </text>
            <text x={geo.lx} y={size.h * 0.12} fill="#8fa8c6" fontSize={13} style={{ fontFamily: "var(--font-inter)" }}>
              Nubes
            </text>
            <text
              x={geo.rx}
              y={size.h * 0.12}
              textAnchor="end"
              fill="#8fa8c6"
              fontSize={13}
              style={{ fontFamily: "var(--font-inter)" }}
            >
              ERP
            </text>
          </g>
        </svg>
      )}

      {active && (
        <HubTooltip
          label={active.label}
          flow={active.flow}
          action={actionText(active)}
          x={active.tipX}
          y={active.tipY}
          placement={active.placement}
          containerWidth={size.w}
        />
      )}
    </div>
  );
}
