"use client";

import { motion } from "framer-motion";
import { usePreloader } from ".";

/**
 * Pantalla de carga del prototipo: el anillo, la R y la nube del logo
 * se dibujan con trazos animados y abajo avanza una barra azul → teal.
 */
export default function Loader() {
  const { loadingPercent } = usePreloader();

  return (
    <motion.div
      aria-hidden="true"
      className="rc-boot fixed inset-0 z-[100] grid place-content-center justify-items-center gap-[18px] bg-space"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
    >
      <svg viewBox="0 0 120 120" width={110} height={110}>
        <circle
          cx={60}
          cy={60}
          r={52}
          fill="none"
          stroke="hsl(var(--teal))"
          strokeWidth={2}
          strokeDasharray={327}
          strokeDashoffset={327}
          style={{ animation: "rc-draw 1.1s ease-out forwards" }}
        />
        <path
          d="M44 88V32h18a14 14 0 0 1 0 28H44M60 60l18 28"
          fill="none"
          stroke="#fff"
          strokeWidth={9}
          strokeLinejoin="round"
          strokeDasharray={200}
          strokeDashoffset={200}
          style={{ animation: "rc-draw 1s .2s ease-out forwards" }}
        />
        <path
          d="M34 74a9 9 0 0 1 2-17 12 12 0 0 1 22-3 9 9 0 0 1 4 17z"
          fill="hsl(var(--blue))"
          style={{
            opacity: 0,
            transform: "translateX(-14px)",
            animation: "rc-in .5s .8s ease-out forwards",
          }}
        />
      </svg>
      <b
        className="font-display text-[22px] font-normal tracking-[0.32em] text-white"
        style={{ opacity: 0, animation: "rc-in .5s .5s forwards" }}
      >
        ROPENCORP
      </b>
      <i className="block h-[2px] w-40 overflow-hidden bg-[#16263e]">
        <span
          className="block h-full bg-gradient-to-r from-blue to-teal transition-[width] duration-200"
          style={{ width: `${loadingPercent}%` }}
        />
      </i>
    </motion.div>
  );
}
