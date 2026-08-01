"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

// Importa los estilos de Swiper
import "swiper/css";
import "swiper/css/autoplay";

// Lista de logos de clientes (puedes mover esto a tu archivo de datos si prefieres)
// scale: compensa el padding transparente propio del archivo (medido con un análisis de píxeles)
// dark: logos claros/blancos que se lavan sobre tarjeta clara (bioendesa, Guanacos) — usan
// fondo oscuro como mejor tratamiento posible hasta tener una versión del archivo con más contraste.
const clientLogos = [
  {
    src: "/assets/clientes/otrologo.png", // Reemplaza con tus archivos de logo
    alt: "Logo Cliente 1",
  },
  {
    src: "/assets/clientes/pngegg.png",
    alt: "Logo Cliente 2",
  },
  {
    src: "/assets/clientes/alleata.png",
    alt: "Logo Cliente 3",
    scale: 1.45,
  },
  {
    src: "/assets/clientes/moretti.png",
    alt: "Logo Cliente 4",
  },
  {
    src: "/assets/clientes/sirexbios.png",
    alt: "Logo Cliente 5",
  },
  {
    src: "/assets/clientes/quintino.png",
    alt: "Logo Cliente 6",
  },
  {
    src: "/assets/clientes/camiomendo.png",
    alt: "Logo Cliente 7",
  },
  {
    src: "/assets/clientes/bioendesa.png",
    alt: "Logo Cliente 8",
    dark: true,
  },
  {
    src: "/assets/clientes/mandiocalogo.png",
    alt: "Logo Cliente 9",
  },
  {
    src: "/assets/clientes/oriunda.png",
    alt: "Logo Cliente 10",
  },
  {
    src: "/assets/clientes/Solutec.png",
    alt: "Logo Cliente 11",
  },
  {
    src: "/assets/clientes/porcelanosa.png",
    alt: "Logo Cliente 12",
  },
  {
    src: "/assets/clientes/APOLO-SIN-FONDO-PARA-FONDO-CLARO (1).png",
    alt: "Logo Cliente 13",
    scale: 1.35,
  },
  {
    src: "/assets/clientes/Guanacos.svg",
    alt: "Logo Cliente 14",
    dark: true,
  },
  // Añade más logos según necesites
];

const ClientsCarousel = () => {
  return (
    <section className="py-16 sm:py-24 bg-transparent">
      <h2 className="text-2xl font-bold text-center text-foreground mb-12">
        Empresas que confían en nosotros
      </h2>
      <Swiper
        modules={[Autoplay]}
        grabCursor={true}
        allowTouchMove={true}
        speed={1200}
        spaceBetween={50}
        slidesPerView={2}
        loop={true}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          640: {
            slidesPerView: 3,
            spaceBetween: 40,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 50,
          },
          1024: {
            slidesPerView: 5,
            spaceBetween: 60,
          },
        }}
        className="w-full px-4"
      >
        {clientLogos.map((logo, index) => (
          <SwiperSlide key={index} className="flex items-center justify-center">
            <div
              className={`flex h-24 w-full items-center justify-center overflow-hidden rounded-xl p-5 ${
                logo.dark ? "bg-neutral-800" : "bg-neutral-200"
              }`}
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-full w-full object-contain"
                style={logo.scale ? { transform: `scale(${logo.scale})` } : undefined}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default ClientsCarousel;