import type { CloudId } from "./clouds";

/**
 * Casos de éxito de la sección #casos. Todos usan el mismo formato, pensado
 * también para una página por caso más adelante (/casos/[caso]): el id es el slug.
 *
 * Solo casos y cifras reales. El cliente se nombra igual que en src/data/clients.ts
 * para reutilizar su logo.
 */

export type CaseStep = {
  title: string;
  text: string;
};

export type CaseStat = {
  value: number;
  label: string;
};

/**
 * Línea de la terminal simulada:
 * - "$": comando · "→": paso de sincronización · "?": evaluación · "✓": resultado.
 * `result` se muestra en verde al terminar de escribir la línea (OK, 201…).
 */
export type TerminalLine = {
  kind: "$" | "→" | "?" | "✓";
  text: string;
  result?: string;
};

export type CaseTerminal = {
  title: string;
  /** Resumen para lectores de pantalla: la animación es decorativa. */
  summary: string;
  lines: TerminalLine[];
};

/** Opcional: no se muestra si falta la frase. */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export type CaseStudy = {
  id: string;
  /** Nombre exacto del cliente en src/data/clients.ts */
  client: string;
  title: string;
  intro: string;
  steps: CaseStep[];
  stats: CaseStat[];
  terminal?: CaseTerminal;
  testimonial?: Testimonial;
  /** Nubes y ERP del caso, para enlazarlo desde otras secciones o páginas. */
  clouds: CloudId[];
  erps: string[];
};

export const casos: CaseStudy[] = [
  {
    id: "sirex-bios",
    client: "SIREX Bios",
    title: "Caso destacado: pedidos médicos de punta a punta",
    intro:
      "SIREX Bios vende inyectables y prótesis. Necesitaba que el equipo comercial cargara pedidos en Salesforce y que llegaran solos a Tango, con control de crédito y deuda antes de despachar.",
    steps: [
      {
        title: "El vendedor carga el pedido en Salesforce",
        text: "Productos, stock disponible por depósito y precios con descuentos por acuerdo comercial.",
      },
      {
        title: "Aprobación automática según riesgo",
        text: "Límite de crédito, días de atraso, condición de venta y deuda del médico se evalúan en un único proceso.",
      },
      {
        title: "Envío directo a Tango",
        text: "Si no hay riesgo, el pedido viaja al ERP sin intervención y vuelve con su número.",
      },
      {
        title: "Sincronización permanente",
        text: "Clientes, productos, precios, stock, saldos y deudas se actualizan solos desde Tango.",
      },
    ],
    stats: [
      { value: 11, label: "procesos de Tango integrados" },
      { value: 12, label: "sincronizaciones programadas" },
      { value: 5, label: "criterios de aprobación en un solo flujo" },
      { value: 0, label: "recarga manual de pedidos en el ERP" },
    ],
    terminal: {
      title: "sirex · integración Salesforce ↔ Tango",
      summary:
        "Simulación de la integración: Salesforce sincroniza clientes, vendedores, artículos, precios, stock, saldos y deudas desde Tango; evalúa el riesgo de cada pedido y, si no hay riesgo, lo envía a Tango y recibe el número de pedido.",
      lines: [
        { kind: "$", text: "sync --org SIREX_PROD --erp tango" },
        { kind: "→", text: "Clientes GVA14 · proceso 2117", result: "OK" },
        { kind: "→", text: "Vendedores GVA23 · proceso 952", result: "OK" },
        { kind: "→", text: "Artículos STA11 · proceso 87", result: "OK" },
        { kind: "→", text: "Precios GVA10 · proceso 10348", result: "OK" },
        { kind: "→", text: "Stock por depósito · proceso 17668", result: "OK" },
        { kind: "→", text: "Saldos de clientes · proceso 12205", result: "OK" },
        { kind: "→", text: "Deudas vencidas · proceso 17953", result: "OK" },
        { kind: "$", text: "pedido nuevo · Opportunity" },
        { kind: "?", text: "Evaluando crédito, atraso, condición y deuda del médico" },
        { kind: "✓", text: "Sin riesgo: aprobación automática" },
        { kind: "→", text: "POST pedido GVA21 · proceso 19845", result: "201" },
        { kind: "✓", text: "Número de pedido devuelto a Salesforce" },
      ],
    },
    // testimonial: { quote: "", name: "", role: "" }, // pendiente de un testimonio real
    clouds: ["sales-cloud"],
    erps: ["Tango"],
  },
];

export function getCaso(id: string): CaseStudy | undefined {
  return casos.find((c) => c.id === id);
}

/** Nota al pie de la sección. Vacía = no se muestra. */
export const casosNote = "Próximamente, más casos: Porcelanosa, Alleata, Apolo y otros.";
