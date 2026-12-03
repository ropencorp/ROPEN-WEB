"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; z: number; t: number };

/**
 * Cielo de estrellas en canvas, portado del prototipo.
 * - Parallax con el scroll (cada estrella según su profundidad z) y con el mouse.
 * - Se pausa cuando la pestaña no está visible.
 * - Con prefers-reduced-motion dibuja un único cuadro estático.
 */
export default function StarfieldCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars: Star[] = [];
    let w = 0;
    let h = 0;
    let mouseX = 0;
    let raf = 0;

    const seed = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round((w * h) / 5200);
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 3,
        z: Math.random() * 0.9 + 0.1,
        t: Math.random() * Math.PI * 2,
      }));
    };

    const draw = (time: number) => {
      const scroll = reduced ? 0 : window.scrollY;
      const band = h * 3;
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const y = (((s.y - scroll * s.z * 0.35) % band) + band) % band;
        if (y > h) continue;
        const x = s.x + mouseX * s.z * 14;
        const twinkle = reduced ? 1 : 0.35 + 0.65 * Math.abs(Math.sin(s.t + (time / 1400) * s.z));
        ctx.globalAlpha = twinkle * s.z;
        ctx.fillStyle = s.z > 0.8 ? "#bfe7ff" : "#fff";
        ctx.fillRect(x, y, s.z * 1.8, s.z * 1.8);
      }
      ctx.globalAlpha = 1;
    };

    const loop = (time: number) => {
      draw(time);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (reduced || raf || document.hidden) return;
      raf = requestAnimationFrame(loop);
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onResize = () => {
      seed();
      if (reduced) draw(0);
    };
    const onPointer = (e: PointerEvent) => {
      mouseX = e.clientX / window.innerWidth - 0.5;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    seed();
    if (reduced) draw(0);
    else start();

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });

    return () => {
      stop();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
