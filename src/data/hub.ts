/**
 * Datos del diagrama del hero (HubDiagram): Salesforce al centro,
 * nubes a la izquierda, ERP a la derecha e IA arriba.
 *
 * Cada nodo tiene un destino:
 * - "cloud": abre la ventana de esa nube (CloudDialog, Fase 4). El id coincide
 *   con el de src/data/clouds.ts.
 * - "stack": aprieta esa tecla del teclado 3D (Fase 6).
 */

export type CloudId =
  | "sales-cloud"
  | "service-cloud"
  | "marketing-cloud"
  | "data-cloud"
  | "agentforce"
  | "experience-cloud"
  | "commerce-cloud"
  | "mulesoft"
  | "tableau"
  | "slack";

export type HubTarget =
  | { type: "cloud"; cloud: CloudId }
  | { type: "stack"; key: string };

export type HubNode = {
  label: string;
  /** Qué dato viaja entre este sistema y Salesforce */
  flow: string;
  color: string;
  target: HubTarget;
};

const ERP_COLOR = "#a9c4dd"; // mist
const AI_COLOR = "#3fb8af"; // teal

export const hubClouds: HubNode[] = [
  {
    label: "Sales",
    flow: "Oportunidades, cotizaciones y pedidos",
    color: "#5b8ab8",
    target: { type: "cloud", cloud: "sales-cloud" },
  },
  {
    label: "Service",
    flow: "Casos, SLA y encuestas",
    color: "#3fb8af",
    target: { type: "cloud", cloud: "service-cloud" },
  },
  {
    label: "Marketing",
    flow: "Segmentos y journeys",
    color: "#e0794b",
    target: { type: "cloud", cloud: "marketing-cloud" },
  },
  {
    label: "Data Cloud",
    flow: "Perfil único del cliente",
    color: "#7a6ff0",
    target: { type: "cloud", cloud: "data-cloud" },
  },
  {
    label: "Experience",
    flow: "Portales de autogestión",
    color: "#c2508a",
    target: { type: "cloud", cloud: "experience-cloud" },
  },
];

export const hubErps: HubNode[] = [
  {
    label: "SAP",
    flow: "Clientes, materiales y facturas",
    color: ERP_COLOR,
    target: { type: "stack", key: "Z" },
  },
  {
    label: "NetSuite",
    flow: "Pedidos, cobranzas y stock",
    color: ERP_COLOR,
    target: { type: "stack", key: "X" },
  },
  {
    label: "Odoo",
    flow: "Ventas, inventario y facturación",
    color: ERP_COLOR,
    target: { type: "stack", key: "C" },
  },
  {
    label: "Tango",
    flow: "Pedidos, precios, stock y deudas",
    color: ERP_COLOR,
    target: { type: "stack", key: "V" },
  },
  {
    label: "Conexa",
    flow: "Facturación y cobranza",
    color: ERP_COLOR,
    target: { type: "stack", key: "B" },
  },
];

export const hubAi: HubNode[] = [
  {
    label: "Agentforce",
    flow: "Agentes que actúan sobre tus datos",
    color: AI_COLOR,
    target: { type: "cloud", cloud: "agentforce" },
  },
  {
    label: "Claude",
    flow: "Resúmenes, análisis y asistentes",
    color: AI_COLOR,
    target: { type: "stack", key: "G" },
  },
  {
    label: "Slack",
    flow: "Aprobaciones y alertas al equipo",
    color: AI_COLOR,
    target: { type: "cloud", cloud: "slack" },
  },
];
