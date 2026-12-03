import type { CloudId, HubTarget } from "@/data/hub";

/**
 * Acciones de los nodos del HubDiagram.
 *
 * Por defecto, un clic hace scroll a la sección del destino (#soluciones o #stack).
 * Cuando existan, CloudDialog (Fase 4) y el teclado 3D (Fase 6) registran su
 * manejador y el clic abre la nube o aprieta la tecla. El diagrama no cambia.
 */

type CloudOpener = (cloud: CloudId) => void;
type StackPresser = (key: string) => void;

let cloudOpener: CloudOpener | null = null;
let stackPresser: StackPresser | null = null;

/** Sección a la que lleva cada tipo de destino. */
export const TARGET_SECTION: Record<HubTarget["type"], string> = {
  cloud: "soluciones",
  stack: "stack",
};

export function registerCloudOpener(fn: CloudOpener) {
  cloudOpener = fn;
  return () => {
    if (cloudOpener === fn) cloudOpener = null;
  };
}

export function registerStackPresser(fn: StackPresser) {
  stackPresser = fn;
  return () => {
    if (stackPresser === fn) stackPresser = null;
  };
}

function handlerFor(target: HubTarget) {
  return target.type === "cloud" ? cloudOpener : stackPresser;
}

/** ¿El destino tiene adónde ir? (manejador registrado o sección presente) */
export function isTargetAvailable(target: HubTarget) {
  if (handlerFor(target)) return true;
  return typeof document !== "undefined" && !!document.getElementById(TARGET_SECTION[target.type]);
}

/** Ejecuta el destino: usa el manejador si existe; si no, hace scroll a la sección. */
export function runTarget(target: HubTarget, scrollTo: (id: string) => boolean) {
  if (target.type === "cloud" && cloudOpener) return cloudOpener(target.cloud);
  if (target.type === "stack" && stackPresser) return stackPresser(target.key);
  scrollTo(TARGET_SECTION[target.type]);
}
