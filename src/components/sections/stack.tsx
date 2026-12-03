"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { stackKeys, getStackKey, type StackKey } from "@/data/stack";
import { registerStackPresser, runTarget } from "@/lib/hub-actions";
import { useScrollToSection } from "@/hooks/use-scroll-to-section";
import CssKeyboard from "../stack/css-keyboard";
import Keyboard3D from "../stack/keyboard-3d";
import type { KeyboardScene } from "../stack/keyboard-3d/scene";

/** ¿El foco está en un campo de texto? Ahí las letras son para escribir. */
function isTyping() {
  const el = document.activeElement as HTMLElement | null;
  if (!el) return false;
  return /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable;
}

/** #stack: teclado 3D (con respaldo CSS) y panel de la tecnología elegida. */
export default function StackSection() {
  const prefersReduced = useReducedMotion();
  const reduced = !!prefersReduced;
  const scrollTo = useScrollToSection();
  const section = useRef<HTMLElement>(null);
  const scene = useRef<KeyboardScene | null>(null);
  const [active, setActive] = useState<StackKey>(stackKeys[0]);
  const [pressed, setPressed] = useState<string | null>(null);
  const [has3d, setHas3d] = useState(false);
  const [inView, setInView] = useState(false);

  /** Muestra la tecnología en el panel; con `animate`, además hunde la tecla. */
  const select = useCallback((key: string, animate = true) => {
    const k = getStackKey(key);
    if (!k) return false;
    setActive(k);
    if (animate) {
      scene.current?.press(k.key);
      setPressed(k.key);
      window.setTimeout(() => setPressed((p) => (p === k.key ? null : p)), 150);
    }
    return true;
  }, []);

  const onReady = useCallback((s: KeyboardScene | null) => {
    scene.current = s;
    setHas3d(!!s);
  }, []);
  const onFail = useCallback(() => setHas3d(false), []);

  // Atajos de letras: solo con #stack en pantalla (en la Fase 10 se vuelven globales
  // con su interruptor). Se ignoran al escribir en un campo, con una ventana abierta
  // o con Ctrl, Alt o Cmd.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (isTyping() || document.querySelector('[role="dialog"]')) return;
      if (e.key.length !== 1) return;
      select(e.key);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [inView, select]);

  // El HubDiagram del hero (SAP, NetSuite, Odoo, Tango, Conexa, Claude) trae acá
  // y aprieta la tecla cuando el scroll llega.
  useEffect(
    () =>
      registerStackPresser((key) => {
        select(key, false);
        scrollTo("stack");
        window.setTimeout(() => select(key), reduced ? 0 : 900);
      }),
    [select, scrollTo, reduced]
  );

  const goContact = (e: MouseEvent<HTMLAnchorElement>) => {
    if (scrollTo("contact")) e.preventDefault();
  };

  return (
    <section
      ref={section}
      id="stack"
      className="overflow-hidden px-[max(5vw,16px)] py-[clamp(40px,6vw,88px)] text-white"
    >
      <div className="mx-auto max-w-[1240px]">
        <h2 className="max-w-[20ch] bg-gradient-to-b from-white from-30% to-[#9fb6d3] bg-clip-text text-[clamp(30px,3.6vw,44px)] leading-[1.05] text-transparent">
          Nuestro stack
        </h2>
        <p className="mt-3.5 max-w-[60ch] text-[17px] text-[#b8c9de]">
          Cada tecla es una tecnología que implementamos. Apretá su letra en tu teclado o hacé clic.
        </p>

        <div className="mt-5 grid items-center gap-[30px] lg:grid-cols-[1.3fr_1fr]">
          <div className="relative grid h-[clamp(380px,44vw,540px)] place-items-center [perspective:1400px]">
            <CssKeyboard
              keys={stackKeys}
              pressed={pressed}
              hidden={has3d}
              onPress={(k) => select(k)}
              onHover={(k) => select(k)}
            />
            <Keyboard3D
              keys={stackKeys}
              reduced={reduced}
              onPress={(k) => select(k)}
              onHover={(k) => select(k)}
              onReady={onReady}
              onFail={onFail}
            />
          </div>

          <div
            aria-live="polite"
            className="min-h-[190px] border-l-4 border-[var(--ic)] py-1.5 pl-5 transition-colors duration-300"
            style={{ "--ic": active.color } as CSSProperties}
          >
            <span className="text-[13px] text-[#8fa8c6]">{active.group}</span>
            <h3 className="mb-2.5 mt-1.5 text-[30px] leading-tight">{active.name}</h3>
            <p className="max-w-[44ch] text-[#c9d8ea]">{active.description}</p>
            {/* Agregado nuestro respecto del prototipo: cada tecla cierra con una acción. */}
            {active.cloud ? (
              <button
                type="button"
                onClick={() => runTarget({ type: "cloud", cloud: active.cloud! }, scrollTo)}
                className="mt-4 text-sm font-semibold text-blue transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
              >
                Ver en detalle →
              </button>
            ) : (
              <a
                href="#contact"
                onClick={goContact}
                className="mt-4 inline-block text-sm font-semibold text-blue no-underline transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal"
              >
                Hablemos de {active.name} →
              </a>
            )}
          </div>
        </div>

        <p className="mt-[22px] text-sm text-[#8fa8c6]">
          Pista: probá Q, T, G o Z.
          {has3d && " Arrastrá el teclado para girarlo y hacé doble clic para centrarlo."}
        </p>
      </div>
    </section>
  );
}
