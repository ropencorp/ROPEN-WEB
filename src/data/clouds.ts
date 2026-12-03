/**
 * Nubes de Salesforce que implementamos: grilla de #soluciones, ventana CloudDialog
 * y, más adelante, las páginas /soluciones/[nube] (Fase 11).
 *
 * El id sirve también como slug de la URL y es el mismo que usa el HubDiagram
 * (src/data/hub.ts) para abrir la ventana de cada nube.
 */

export const CLOUD_IDS = [
  "sales-cloud",
  "service-cloud",
  "marketing-cloud",
  "data-cloud",
  "agentforce",
  "experience-cloud",
  "commerce-cloud",
  "mulesoft",
  "tableau",
  "slack",
] as const;

export type CloudId = (typeof CLOUD_IDS)[number];

/** Ilustración de la diapositiva "Qué resuelve" (src/components/clouds/cloud-art.tsx). */
export type CloudArtKind =
  | "pipe"
  | "tickets"
  | "journey"
  | "profile"
  | "agent"
  | "portal"
  | "shop"
  | "mesh"
  | "chart"
  | "chat";

export type Cloud = {
  id: CloudId;
  name: string;
  /** Color de la nube: punto de la tarjeta, brillo, cabecera de la ventana e ilustraciones. */
  color: string;
  /** Qué resuelve. Texto de la tarjeta y de la primera diapositiva. */
  summary: string;
  art: CloudArtKind;
  /** Cómo la implementamos. */
  approach: string;
  /** Los cuatro pasos propios de la implementación. */
  steps: [string, string, string, string];
  /** Con qué se conecta habitualmente. */
  integrations: string[];
  /**
   * Clientes reales que la usan, por nombre exacto de src/data/clients.ts.
   * Vacío = no se muestra la fila "Lo implementamos en".
   * Nunca cargar empresas de ejemplo.
   */
  clients: string[];
};

const clouds: Record<CloudId, Cloud> = {
  "sales-cloud": {
    id: "sales-cloud",
    name: "Sales Cloud",
    color: "#5b8ab8",
    summary: "Pipeline, cotizaciones y pronóstico de ventas conectados con precios y stock del ERP.",
    art: "pipe",
    approach:
      "Modelamos el embudo real del equipo, cargamos listas de precios desde el ERP y automatizamos cotizaciones y aprobaciones.",
    steps: ["Embudo", "Precios ERP", "Cotizador", "Pronóstico"],
    integrations: ["SAP", "NetSuite", "Tango", "Slack"],
    clients: ["SIREX Bios"],
  },
  "service-cloud": {
    id: "service-cloud",
    name: "Service Cloud",
    color: "#3fb8af",
    summary: "Casos por email, WhatsApp y web, con encuestas de satisfacción y SLA automáticos.",
    art: "tickets",
    approach:
      "Email-to-Case, enrutamiento por habilidades, SLA y encuestas automáticas a las 24 horas de cerrar el caso.",
    steps: ["Canales", "Enrutamiento", "SLA", "Encuestas"],
    integrations: ["WhatsApp", "Email", "Slack", "ERP"],
    clients: [],
  },
  "marketing-cloud": {
    id: "marketing-cloud",
    name: "Marketing Cloud",
    color: "#e0794b",
    summary: "Journeys y campañas segmentadas con datos reales de compra.",
    art: "journey",
    approach: "Diseñamos journeys con disparadores de compra y segmentos que se actualizan solos.",
    steps: ["Segmentos", "Journeys", "Contenido", "Medición"],
    integrations: ["Data Cloud", "Commerce", "CRM"],
    clients: [],
  },
  "data-cloud": {
    id: "data-cloud",
    name: "Data Cloud",
    color: "#7a6ff0",
    summary: "Una vista única del cliente, lista para que la IA trabaje sobre datos confiables.",
    art: "profile",
    approach: "Unificamos clientes de CRM, ERP y web en un perfil único con reglas de identidad.",
    steps: ["Fuentes", "Identidad", "Perfil único", "Activación"],
    integrations: ["SAP", "NetSuite", "Web", "Marketing"],
    clients: [],
  },
  agentforce: {
    id: "agentforce",
    name: "Agentforce",
    color: "#1fa37a",
    summary: "Agentes que atienden, califican leads y resuelven tareas dentro de Salesforce.",
    art: "agent",
    approach:
      "Definimos temas, acciones y límites del agente, lo conectamos a tus datos y lo probamos con casos reales antes de salir.",
    steps: ["Temas", "Acciones", "Límites", "Pruebas"],
    integrations: ["Service", "Sales", "Slack", "Data Cloud"],
    clients: [],
  },
  "experience-cloud": {
    id: "experience-cloud",
    name: "Experience Cloud",
    color: "#c2508a",
    summary: "Portales para clientes, distribuidores y médicos con autogestión.",
    art: "portal",
    approach: "Portales con login, autogestión de pedidos y casos, y la identidad de tu marca.",
    steps: ["Accesos", "Marca", "Autogestión", "Lanzamiento"],
    integrations: ["Service", "Sales", "ERP"],
    clients: [],
  },
  "commerce-cloud": {
    id: "commerce-cloud",
    name: "Commerce Cloud",
    color: "#d4a72c",
    summary: "Tienda B2B o B2C integrada con catálogo, precios y pedidos.",
    art: "shop",
    approach: "Catálogo, precios por cliente y checkout conectados al stock del ERP.",
    steps: ["Catálogo", "Precios", "Checkout", "Stock ERP"],
    integrations: ["Odoo", "SAP", "Marketing"],
    clients: [],
  },
  mulesoft: {
    id: "mulesoft",
    name: "MuleSoft",
    color: "#2f7fd6",
    summary: "Integraciones robustas y reutilizables entre Salesforce y cualquier sistema.",
    art: "mesh",
    approach: "APIs reutilizables con monitoreo, reintentos y alertas cuando algo falla.",
    steps: ["APIs", "Mapeos", "Reintentos", "Monitoreo"],
    integrations: ["SAP", "NetSuite", "Odoo", "Tango"],
    clients: [],
  },
  tableau: {
    id: "tableau",
    name: "Tableau",
    color: "#4f6d8f",
    summary: "Tableros de gestión con datos de CRM y ERP juntos.",
    art: "chart",
    approach: "Tableros de ventas, cobranzas y stock con datos de CRM y ERP actualizados.",
    steps: ["Datos", "Modelo", "Tableros", "Alertas"],
    integrations: ["Salesforce", "ERP", "Data Cloud"],
    clients: [],
  },
  slack: {
    id: "slack",
    name: "Slack",
    color: "#8e4fb5",
    summary: "Aprobaciones, alertas y agentes de IA donde ya conversa tu equipo.",
    art: "chat",
    approach:
      "Aprobaciones con un clic, alertas de oportunidades y agentes de IA en los canales del equipo.",
    steps: ["Canales", "Aprobaciones", "Alertas", "Agentes IA"],
    integrations: ["Sales", "Service", "Agentforce", "Claude"],
    clients: [],
  },
};

/** Las nubes en el orden de la grilla. */
export const cloudList: Cloud[] = CLOUD_IDS.map((id) => clouds[id]);

export function getCloud(id: CloudId): Cloud {
  return clouds[id];
}

/** Para las rutas /soluciones/[nube]: el slug es el id. */
export function isCloudId(slug: string): slug is CloudId {
  return (CLOUD_IDS as readonly string[]).includes(slug);
}
