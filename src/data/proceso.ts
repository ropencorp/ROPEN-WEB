/** "Cómo trabajamos" (#proceso): los 4 pasos del método. */

export type ProcesoStep = { title: string; text: string };

/**
 * Paso 2. El prototipo decía "con alcance y plazos cerrados": no se publica así.
 * Prometemos lo que controlamos (el método), no el resultado: el alcance de una
 * migración crece cuando se mide bien, y eso no depende de nosotros.
 * Elegida la A ("acordados", 2026-12-03): dice algo concreto y cierto, y no promete
 * que el alcance y los plazos no se muevan.
 */
export const disenoVariantes = {
  acordados:
    "Arquitectura de Salesforce, integraciones e IA pensadas juntas, con alcance y plazos acordados antes de empezar.",
  escrito:
    "Arquitectura de Salesforce, integraciones e IA pensadas juntas, con un alcance escrito y un plan de trabajo.",
} as const;
export type DisenoVariante = keyof typeof disenoVariantes;
export const diseno: DisenoVariante = "acordados";

/**
 * Paso 3. "Pruebas en sandbox" confirmado. Va la condicional (`aparte`) porque es
 * verdadera se cotice o no la capacitación por separado. Si Nahuel confirma que la
 * capacitación va siempre incluida, se pasa a `incluida` (la frase del prototipo).
 */
export const implementacionVariantes = {
  incluida:
    "Entregas cortas, pruebas en sandbox y capacitación a tu equipo antes de pasar a producción.",
  aparte:
    "Entregas cortas y pruebas en sandbox antes de pasar a producción. Si lo necesitás, sumamos la capacitación a tu equipo al alcance.",
} as const;
export const implementacion: keyof typeof implementacionVariantes = "aparte";

export const proceso: ProcesoStep[] = [
  {
    title: "Diagnóstico",
    text: "Relevamos procesos, sistemas y datos. Salís con un mapa claro de qué conectar y en qué orden.",
  },
  { title: "Diseño", text: disenoVariantes[diseno] },
  { title: "Implementación", text: implementacionVariantes[implementacion] },
  {
    title: "Evolución",
    text: "Soporte, monitoreo de integraciones y nuevas automatizaciones a medida que el negocio crece.",
  },
];
