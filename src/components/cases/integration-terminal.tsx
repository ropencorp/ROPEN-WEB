"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { CaseTerminal, TerminalLine } from "@/data/casos";

const MAX_ROWS = 11;
const TYPE_STEP = 2; // caracteres por tic
const TYPE_DELAY = 22;

const kindColor: Record<TerminalLine["kind"], string> = {
  $: "text-mist",
  "→": "text-blue",
  "?": "text-[#d4a72c]",
  "✓": "text-[#5fd3a0]",
};

type Row = { key: number; line: TerminalLine; typed: number };

/**
 * Terminal simulada de una integración. Escribe las líneas en bucle, solo mientras
 * está en pantalla y la pestaña está visible; si sale de pantalla se pausa donde quedó.
 * Con movimiento reducido muestra todas las líneas fijas.
 */
export default function IntegrationTerminal({ terminal }: { terminal: CaseTerminal }) {
  // La preferencia se aplica después de montar: el HTML estático trae la versión animada
  // y cambiarla en el primer render del cliente rompería la hidratación.
  const prefersReduced = useReducedMotion();
  const [reduced, setReduced] = useState(false);
  useEffect(() => setReduced(!!prefersReduced), [prefersReduced]);
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [, render] = useReducer((n: number) => n + 1, 0);
  // Estado del tipeo fuera de React para poder pausarlo y retomarlo sin perder el punto.
  const st = useRef({ idx: 0, typing: false, rows: [] as Row[], nextKey: 0 });

  // Corre solo si está en pantalla y la pestaña visible.
  useEffect(() => {
    const el = box.current;
    if (!el || reduced) return;
    let onScreen = false;
    const sync = () => setActive(onScreen && document.visibilityState === "visible");
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [reduced]);

  useEffect(() => {
    if (!active || reduced) return;
    const { lines } = terminal;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const s = st.current;
      if (!s.typing) {
        s.rows = [...s.rows, { key: s.nextKey++, line: lines[s.idx % lines.length], typed: 0 }].slice(-MAX_ROWS);
        s.typing = true;
      }
      const row = s.rows[s.rows.length - 1];
      row.typed = Math.min(row.line.text.length, row.typed + TYPE_STEP);
      render();
      if (row.typed < row.line.text.length) {
        timer = setTimeout(tick, TYPE_DELAY);
        return;
      }
      s.typing = false;
      s.idx++;
      const endOfLoop = s.idx % lines.length === 0;
      timer = setTimeout(tick, row.line.kind === "$" ? 900 : endOfLoop ? 2600 : 420);
    };

    timer = setTimeout(tick, 300);
    return () => clearTimeout(timer);
  }, [active, reduced, terminal]);

  const rows: Row[] = reduced
    ? terminal.lines.map((line, i) => ({ key: i, line, typed: line.text.length }))
    : st.current.rows;

  return (
    <figure className="mt-[30px] overflow-hidden rounded-xl border border-[rgba(120,160,210,.18)] bg-[rgba(2,6,12,.85)] shadow-[0_0_40px_rgba(63,184,175,.08)]">
      <figcaption className="flex items-center gap-[7px] border-b border-[rgba(120,160,210,.18)] px-3.5 py-2.5 text-[13px] text-[#8fa8c6]">
        <i aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#e0614b]" />
        <i aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#d4a72c]" />
        <i aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[#16a06e]" />
        <span className="ml-2 truncate">{terminal.title}</span>
        <em className="ml-auto shrink-0 rounded-full border border-[#2a4568] px-2 py-0.5 text-xs not-italic">
          simulación
        </em>
      </figcaption>
      <p className="sr-only">{terminal.summary}</p>
      <div
        ref={box}
        aria-hidden="true"
        className={cn(
          "flex flex-col justify-end overflow-hidden px-4 py-3.5 font-mono text-[13.5px] leading-[1.75] text-[#c9d8ea]",
          !reduced && "h-[calc(11*1.75em+28px)]"
        )}
      >
        {rows.map(({ key, line, typed }) => {
          const done = typed >= line.text.length;
          return (
            <div
              key={key}
              className={cn(
                "whitespace-pre-wrap [overflow-wrap:anywhere]",
                line.kind === "✓" && "text-[#5fd3a0]"
              )}
            >
              <span className={kindColor[line.kind]}>{line.kind}</span> {line.text.slice(0, typed)}
              {done && line.result && <strong className="font-semibold text-[#5fd3a0]"> {line.result}</strong>}
            </div>
          );
        })}
      </div>
    </figure>
  );
}
