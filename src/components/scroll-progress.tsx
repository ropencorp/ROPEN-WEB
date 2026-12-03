"use client";

import { motion, useScroll } from "framer-motion";

/** Barra fina arriba de todo que muestra cuánto se recorrió de la página. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-blue to-teal"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
