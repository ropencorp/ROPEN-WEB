/** Los tres frentes de la sección #soluciones. */
export type Pillar = {
  title: string;
  color: string;
  items: string[];
};

export const pillars: Pillar[] = [
  {
    title: "Salesforce",
    color: "#5b8ab8",
    items: [
      "Implementación de todas las nubes",
      "Migraciones y rescate de orgs",
      "Desarrollo Apex, LWC y Flows",
      "Soporte y evolución continua",
    ],
  },
  {
    title: "Inteligencia artificial",
    color: "#3fb8af",
    items: [
      "Agentes con Agentforce",
      "Asistentes y automatizaciones con Claude",
      "IA dentro de Slack para tu equipo",
      "Datos listos con Data Cloud",
    ],
  },
  {
    title: "ERP",
    color: "#7a6ff0",
    items: [
      "SAP y NetSuite",
      "Odoo",
      "Tango / Axoft y Conexa",
      "Sincronización de clientes, precios, stock y pedidos",
    ],
  },
];
