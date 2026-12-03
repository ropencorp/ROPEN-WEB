import type { ClientLogo } from "@/data/clients";

/**
 * Clases del tratamiento de los logos de clientes, compartidas por la franja
 * (ClientsCarousel) y la fila "Lo implementamos en" de CloudDialog.
 * Reposo: silueta blanca o gris. Hover: color original sobre su tarjeta.
 */
export const logoRestFilter: Record<ClientLogo["treatment"], string> = {
  mono: "brightness-0 invert group-hover:brightness-100 group-hover:invert-0",
  gray: "grayscale group-hover:grayscale-0",
};

export const logoHoverCard: Record<ClientLogo["hoverCard"], string> = {
  light: "hover:bg-[#eef3f9]/90",
  dark: "hover:bg-navy/70",
};
