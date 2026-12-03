/**
 * Certificaciones del equipo (#certificaciones).
 *
 * Regla de fuente (docs/HALLAZGOS.md): la lista del prototipo no se publica. Cada
 * certificación entra solo cuando Nahuel la confirma, y el dato tiene que contestar
 * tres preguntas: quién la tiene, si está vigente y quién la emitió.
 *
 * Mientras tanto, la sección muestra el resumen público de AppExchange (`certResumen`),
 * sin lista nominal. Sin resumen ni lista, la sección y su link del menú no aparecen.
 */
import { social } from "./social";

export type Certificacion = {
  /** Nombre oficial, como figura en la credencial. */
  name: string;
  /** Área para la tarjeta: "Administración", "Desarrollo", "IA"… */
  area: string;
  /** Quién la tiene: nombre de la persona del equipo. No se muestra en la web. */
  holder: string;
  /** Quién la emitió. */
  issuer: "Salesforce" | "MuleSoft" | "Tableau" | "Slack";
  /** Vigencia comprobada: fecha del chequeo (AAAA-MM-DD) y, si la tiene, vencimiento. */
  verified: { on: string; expires?: string };
  /** Dónde se comprobó: enlace a la credencial verificable (Trailhead, Credly…). */
  evidence: string;
};

export const certificaciones: Certificacion[] = [];

/**
 * Resumen con fuente pública: el listado de ROPENCORP en AppExchange.
 *
 * - `people`: "Certified People", personas empleadas con certificaciones de Salesforce
 *   alineadas a las competencias del listado.
 * - `certifications`: "Certifications", certificaciones de esas personas que el listado
 *   alinea a sus competencias. NO es el total exacto: las que no están alineadas no se
 *   cuentan. La web lo dice al lado de la cifra.
 * - No se publica la calificación (5,00): el listado no aclara qué es el "4" de al lado.
 *
 * Al actualizar las cifras, volver a leer el listado y cambiar `readOn`.
 */
export const certResumen: {
  people: number;
  certifications: number;
  source: { name: string; url: string; readOn: string };
} | null = {
  people: 3,
  certifications: 13,
  source: { name: "AppExchange", url: social.appExchange, readOn: "2026-12-03" },
};

/**
 * Mostrar las dos cifras (3 y 13). En false se ocultan y queda solo la línea con el
 * enlace al listado. Ver docs/AGREGADOS.md, Fase 7.
 */
export const certMostrarCifras = true;

/** Vigente: verificada y sin vencer a la fecha de hoy. */
export function isVigente(c: Certificacion, today = new Date().toISOString().slice(0, 10)) {
  return !c.verified.expires || c.verified.expires >= today;
}

/** Lo que se publica de la lista: solo las vigentes. */
export const certificacionesVigentes = () => certificaciones.filter((c) => isVigente(c));

/** ¿Hay algo con fuente para mostrar? Decide la sección y su link del menú. */
export const hayCertificaciones = () => certResumen !== null || certificacionesVigentes().length > 0;
