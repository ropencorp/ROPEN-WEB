/**
 * Clientes confirmados que aparecen en la franja de logos debajo del hero.
 * Solo clientes reales: nada de logos de ejemplo ni marcas de terceros.
 */
export type ClientLogo = {
  name: string;
  src: string;
  /**
   * Cómo se muestra en reposo sobre el fondo oscuro:
   * - "mono": silueta blanca (brightness(0) invert(1)). Requiere fondo transparente
   *   y que el logo no sea una figura rellena.
   * - "gray": escala de grises. Para logos con fondo opaco o figuras macizas
   *   que con la silueta perderían el dibujo, hasta conseguir una versión mejor.
   */
  treatment: "mono" | "gray";
  /**
   * Tarjeta del hover, donde el logo recupera su color:
   * - "light": tarjeta clara.
   * - "dark": tarjeta navy, para logos con partes blancas que se perderían sobre claro.
   */
  hoverCard: "light" | "dark";
  /**
   * Escala para igualar el peso visual con el resto (referencia: Quintino, ~160x47 px).
   * Compensa el margen transparente del archivo y los logos más compactos.
   */
  scale?: number;
  /** Opacidad en reposo si el logo queda tenue con el valor general (0,6). */
  restOpacity?: number;
};

export const clientLogos: ClientLogo[] = [
  { name: "Alleata", src: "/assets/clientes/alleata.png", treatment: "mono", hoverCard: "light", scale: 2.3 },
  // Fondo naranja opaco: con la silueta quedaría un rectángulo blanco.
  { name: "Moretti", src: "/assets/clientes/moretti.png", treatment: "gray", hoverCard: "light" },
  { name: "SIREX Bios", src: "/assets/clientes/sirexbios.png", treatment: "mono", hoverCard: "light" },
  { name: "Quintino", src: "/assets/clientes/quintino.png", treatment: "mono", hoverCard: "light" },
  // Bloque azul macizo en el diseño.
  {
    name: "Camionera Mendocina",
    src: "/assets/clientes/camiomendo.png",
    treatment: "gray",
    hoverCard: "light",
    scale: 1.9,
    restOpacity: 0.85,
  },
  { name: "Bioendesa", src: "/assets/clientes/bioendesa.png", treatment: "mono", hoverCard: "dark" },
  // El reflejo 3D se vuelve una mancha con la silueta.
  { name: "Mandioca", src: "/assets/clientes/mandiocalogo.png", treatment: "gray", hoverCard: "light" },
  { name: "Oriunda", src: "/assets/clientes/oriunda.png", treatment: "mono", hoverCard: "light" },
  { name: "Solutec", src: "/assets/clientes/Solutec.png", treatment: "mono", hoverCard: "dark" },
  { name: "Porcelanosa", src: "/assets/clientes/porcelanosa.png", treatment: "mono", hoverCard: "light" },
  {
    name: "Apolo",
    src: "/assets/clientes/APOLO-SIN-FONDO-PARA-FONDO-CLARO (1).png",
    treatment: "mono",
    hoverCard: "light",
    scale: 1.35,
  },
  { name: "Guanaco's", src: "/assets/clientes/Guanacos.svg", treatment: "mono", hoverCard: "dark" },
];
