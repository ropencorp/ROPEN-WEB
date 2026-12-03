import type { CloudId } from "./clouds";

/**
 * Teclas del teclado de #stack: cada una es una tecnología que implementamos.
 * Orden = posición en el teclado (6 columnas × 3 filas).
 *
 * Datos del prototipo revisados con la regla de docs/HALLAZGOS.md: son productos
 * y descripciones de servicio, sin cifras ni clientes. Se quitó "como en SIREX"
 * de Tango porque nombra a un cliente sin autorización confirmada.
 */
export type StackKey = {
  /** Letra del teclado físico que la aprieta. */
  key: string;
  /** Sigla impresa en la tecla. */
  short: string;
  name: string;
  group: string;
  color: string;
  description: string;
  /**
   * Nube de la Fase 4. Agregado nuestro respecto del prototipo: el panel muestra
   * "Ver en detalle" y abre la misma ventana (CloudDialog).
   */
  cloud?: CloudId;
};

export const stackKeys: StackKey[] = [
  { key: "Q", short: "SC", name: "Sales Cloud", group: "Salesforce", color: "#2e7fd6", cloud: "sales-cloud",
    description: "Pipeline, cotizaciones y pronóstico conectados con precios y stock del ERP." },
  { key: "W", short: "SV", name: "Service Cloud", group: "Salesforce", color: "#1fa3a0", cloud: "service-cloud",
    description: "Casos por email, WhatsApp y web, con SLA y encuestas de satisfacción automáticas." },
  { key: "E", short: "MC", name: "Marketing Cloud", group: "Salesforce", color: "#e0794b", cloud: "marketing-cloud",
    description: "Journeys y campañas segmentadas con datos reales de compra." },
  { key: "R", short: "DC", name: "Data Cloud", group: "Salesforce", color: "#7a6ff0", cloud: "data-cloud",
    description: "Una vista única del cliente, la base para que la IA trabaje sobre datos confiables." },
  { key: "T", short: "AF", name: "Agentforce", group: "IA", color: "#16a06e", cloud: "agentforce",
    description: "Agentes autónomos que atienden, califican leads y resuelven tareas dentro de Salesforce." },
  { key: "Y", short: "XC", name: "Experience Cloud", group: "Salesforce", color: "#c2508a", cloud: "experience-cloud",
    description: "Portales de autogestión para clientes, distribuidores y médicos." },
  { key: "A", short: "CC", name: "Commerce Cloud", group: "Salesforce", color: "#d4a72c", cloud: "commerce-cloud",
    description: "Tienda B2B o B2C integrada con catálogo, precios y pedidos." },
  { key: "S", short: "MS", name: "MuleSoft", group: "Integración", color: "#1b4f8a", cloud: "mulesoft",
    description: "Integraciones reutilizables entre Salesforce y cualquier sistema." },
  { key: "D", short: "TB", name: "Tableau", group: "Datos", color: "#4f6d8f", cloud: "tableau",
    description: "Tableros de gestión con CRM y ERP en un mismo lugar." },
  { key: "F", short: "SL", name: "Slack", group: "IA y colaboración", color: "#8e4fb5", cloud: "slack",
    description: "Aprobaciones, alertas y agentes de IA donde ya conversa tu equipo." },
  { key: "G", short: "CL", name: "Claude", group: "IA", color: "#c8664a",
    description: "Asistentes y automatizaciones con los modelos de Anthropic: resúmenes, análisis de documentos y agentes." },
  { key: "H", short: "</>", name: "Apex y LWC", group: "Desarrollo", color: "#2b2f36",
    description: "Desarrollo a medida cuando la configuración no alcanza." },
  { key: "Z", short: "SAP", name: "SAP", group: "ERP", color: "#1d6fd1",
    description: "Clientes, materiales, pedidos y facturación sincronizados con Salesforce." },
  { key: "X", short: "NS", name: "NetSuite", group: "ERP", color: "#2f3e55",
    description: "Pedidos, cobranzas y stock entre NetSuite y el CRM sin doble carga." },
  { key: "C", short: "OD", name: "Odoo", group: "ERP", color: "#8a4f7d",
    description: "Integración de ventas, inventario y facturación con Odoo." },
  { key: "V", short: "TG", name: "Tango / Axoft", group: "ERP", color: "#d23b3b",
    description: "Pedidos, precios, stock, saldos y deudas sincronizados con Salesforce." },
  { key: "B", short: "CX", name: "Conexa", group: "ERP", color: "#0f8a7a",
    description: "Facturación y cobranza de Conexa integradas con Salesforce." },
  { key: "N", short: "FL", name: "Flows", group: "Automatización", color: "#3a6ea5",
    description: "Procesos, aprobaciones y tareas programadas sin código." },
];

export function getStackKey(key: string): StackKey | undefined {
  const k = key.toUpperCase();
  return stackKeys.find((s) => s.key === k);
}
