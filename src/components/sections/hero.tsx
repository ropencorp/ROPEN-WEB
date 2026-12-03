"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { usePreloader } from "../preloader";
import HubDiagram from "../hub-diagram/hub-diagram";
import { useScrollToSection } from "@/hooks/use-scroll-to-section";

const btn =
  "inline-block rounded-lg px-5 py-3 text-[15px] font-semibold no-underline transition duration-200 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const btnPrimary = `${btn} bg-teal text-primary-foreground hover:shadow-[0_0_0_1px_hsl(var(--teal)),0_0_28px_hsl(var(--teal)/0.55)]`;
const btnGhost = `${btn} border border-[#3d5b82] text-white hover:shadow-[0_0_0_1px_hsl(var(--teal)),0_0_28px_hsl(var(--teal)/0.55)]`;

const HeroSection = () => {
  const { isLoading } = usePreloader();
  const reduced = useReducedMotion();
  const scrollTo = useScrollToSection();
  // "Ver casos" solo aparece cuando existe la sección #casos (Fase 5).
  const [hasCases, setHasCases] = useState(false);

  useEffect(() => {
    setHasCases(!!document.getElementById("casos"));
  }, []);

  const goTo = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (scrollTo(id)) e.preventDefault();
  };

  // Entrada suave cuando termina el preloader; sin desplazamiento si se pide menos movimiento.
  const enter = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 18 },
    animate: isLoading ? undefined : { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: "easeOut" },
  });

  return (
    <section
      id="top"
      className="px-[max(5vw,16px)] pb-[clamp(40px,6vw,88px)] pt-28 text-white"
      style={{
        background:
          "radial-gradient(60% 50% at 70% 60%, rgba(63,184,175,.14), transparent 70%), radial-gradient(50% 50% at 20% 20%, rgba(91,138,184,.16), transparent 70%)",
      }}
    >
      <div className="mx-auto max-w-[1240px]">
        <motion.h1
          {...enter(0)}
          className="max-w-[17ch] bg-gradient-to-b from-white from-40% to-mist bg-clip-text text-[clamp(38px,5.4vw,68px)] leading-[1.05] text-transparent"
        >
          Salesforce, IA y tu ERP trabajando como un solo sistema
        </motion.h1>

        <motion.p {...enter(0.12)} className="mt-3.5 max-w-[60ch] text-[17px] text-[#b8c9de]">
          Somos partner de Salesforce. Implementamos todas las nubes, sumamos agentes de IA con
          Agentforce y Claude, y las conectamos con SAP, NetSuite, Odoo, Tango y Conexa para que los
          datos fluyan sin carga manual.
        </motion.p>

        <motion.div {...enter(0.24)} className="mt-[26px] flex flex-wrap gap-3">
          <a href="#contact" onClick={goTo("contact")} className={btnPrimary}>
            Agendar un diagnóstico
          </a>
          {hasCases && (
            <a href="#casos" onClick={goTo("casos")} className={btnGhost}>
              Ver casos
            </a>
          )}
        </motion.div>

        <motion.div {...enter(0.36)}>
          <HubDiagram />
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
