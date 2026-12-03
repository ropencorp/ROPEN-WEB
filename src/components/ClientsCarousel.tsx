"use client";

import { useReducedMotion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { cn } from "@/lib/utils";
import { clientLogos, type ClientLogo } from "@/data/clients";

import "swiper/css";
import "swiper/css/autoplay";

// Reposo: silueta blanca o gris al 60 %. Hover: color original sobre su tarjeta.
const restFilter: Record<ClientLogo["treatment"], string> = {
  mono: "brightness-0 invert group-hover:brightness-100 group-hover:invert-0",
  gray: "grayscale group-hover:grayscale-0",
};

const hoverCard: Record<ClientLogo["hoverCard"], string> = {
  light: "hover:bg-[#eef3f9]/90",
  dark: "hover:bg-navy/70",
};

/** Franja compacta de clientes debajo del hero. */
const ClientsCarousel = () => {
  const reduced = useReducedMotion();

  return (
    <section
      id="clientes"
      aria-label="Clientes"
      className="border-b border-border/60 pb-8 pt-7"
    >
      <p className="mx-auto max-w-[1240px] px-[max(5vw,16px)] text-[15px] text-muted-foreground">
        Empresas que confían en nosotros
      </p>
      <Swiper
        modules={[Autoplay]}
        grabCursor
        allowTouchMove
        speed={1200}
        spaceBetween={24}
        slidesPerView={2}
        loop
        // Sin desplazamiento automático si se pide menos movimiento; el arrastre sigue.
        autoplay={
          reduced
            ? false
            : { delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }
        }
        breakpoints={{
          640: { slidesPerView: 3, spaceBetween: 28 },
          768: { slidesPerView: 4, spaceBetween: 32 },
          1024: { slidesPerView: 5, spaceBetween: 40 },
        }}
        className="mt-3.5 w-full px-4 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]"
      >
        {clientLogos.map((logo) => (
          <SwiperSlide key={logo.name} className="flex items-center justify-center">
            <div
              className={cn(
                "group flex h-20 w-full items-center justify-center overflow-hidden rounded-xl p-4 transition-colors duration-300",
                hoverCard[logo.hoverCard]
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- sitio exportado estático, imágenes sin optimizar */}
              <img
                src={logo.src}
                alt={logo.name}
                title={logo.name}
                loading="lazy"
                draggable={false}
                className={cn(
                  "h-full w-full object-contain opacity-[var(--rest-opacity)] transition duration-300 group-hover:opacity-100",
                  restFilter[logo.treatment]
                )}
                style={{
                  transform: logo.scale ? `scale(${logo.scale})` : undefined,
                  // Variable para la opacidad en reposo; el hover la lleva a 1.
                  ["--rest-opacity" as string]: logo.restOpacity ?? 0.6,
                }}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default ClientsCarousel;
