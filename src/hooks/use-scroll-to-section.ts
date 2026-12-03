"use client";

import { useCallback } from "react";
import { useLenis } from "@/lib/lenis";

/** Alto aproximado de la barra fija, para que la sección no quede tapada. */
const HEADER_OFFSET = 72;

/**
 * Devuelve una función que hace scroll a la sección con ese id.
 * Usa Lenis si está activo (la home lo usa) y si no, scrollIntoView.
 * Con prefers-reduced-motion el salto es instantáneo.
 * Devuelve false si la sección no existe.
 */
export function useScrollToSection() {
  const lenis = useLenis();

  return useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return false;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (lenis) {
        lenis.scrollTo(el, { offset: -HEADER_OFFSET, immediate: reduced });
      } else {
        el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      }
      return true;
    },
    [lenis]
  );
}
