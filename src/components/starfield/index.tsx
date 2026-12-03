"use client";

import dynamic from "next/dynamic";

// El canvas solo existe en el cliente: no se renderiza en el servidor.
const Starfield = dynamic(() => import("./starfield-canvas"), { ssr: false });

export default Starfield;
