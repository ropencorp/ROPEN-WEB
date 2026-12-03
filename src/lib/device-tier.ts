/**
 * ¿El equipo es de gama baja? Decide la calidad inicial del teclado 3D
 * (resolución y sombras). No apaga el 3D: solo lo aliviana.
 *
 * Ninguna señal está en todos los navegadores, y una señal ausente NO puede
 * leerse como "equipo potente" (sería un control que parece verde porque no mide).
 * Cada señal ausente tiene un valor por defecto explícito:
 *
 * navigator.deviceMemory (GB, redondeado y acotado a 0,25–8)
 *   - Chrome, Edge, Opera, Samsung Internet: disponible, solo en HTTPS o localhost.
 *   - Firefox: no existe.
 *   - Safari (macOS e iOS): no existe.
 *   → Si falta: "desconocida". No vota ni a favor ni en contra; decide el resto.
 *
 * navigator.hardwareConcurrency (núcleos lógicos)
 *   - Chrome, Edge, Firefox, Safari: disponible.
 *   - Firefox con privacy.resistFingerprinting informa siempre 2, y algunos
 *     navegadores lo limitan por privacidad: puede subestimar, nunca sobrestima.
 *   → Si falta (navegadores muy viejos o bloqueado): se asume gama baja.
 *
 * navigator.connection.saveData (el usuario pidió ahorrar datos)
 *   - Chromium: disponible. Firefox y Safari: no existe.
 *   → Si falta: se asume que no pidió ahorro.
 *
 * Como en Safari y Firefox solo queda hardwareConcurrency, la escena además
 * MIDE: si los primeros cuadros van lentos, baja a calidad liviana sola
 * (ver measureAndDowngrade en keyboard-3d/scene.ts). La detección es el punto
 * de partida; la medición es la que corrige.
 */

export type DeviceTier = {
  lite: boolean;
  /** Qué señales se usaron y con qué valor, para depurar y para las pruebas. */
  signals: {
    memoryGb: number | "desconocida";
    cores: number | "desconocidos";
    saveData: boolean | "desconocido";
  };
  reasons: string[];
};

const LOW_MEMORY_GB = 4;
const LOW_CORES = 4;

export function detectDeviceTier(): DeviceTier {
  const nav = typeof navigator !== "undefined" ? (navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  }) : undefined;

  const memoryGb = typeof nav?.deviceMemory === "number" ? nav.deviceMemory : "desconocida";
  const cores =
    typeof nav?.hardwareConcurrency === "number" && nav.hardwareConcurrency > 0
      ? nav.hardwareConcurrency
      : "desconocidos";
  const saveData =
    typeof nav?.connection?.saveData === "boolean" ? nav.connection.saveData : "desconocido";

  const reasons: string[] = [];
  if (memoryGb !== "desconocida" && memoryGb <= LOW_MEMORY_GB) reasons.push(`memoria ${memoryGb} GB`);
  if (cores === "desconocidos") reasons.push("núcleos desconocidos: se asume gama baja");
  else if (cores <= LOW_CORES) reasons.push(`${cores} núcleos`);
  if (saveData === true) reasons.push("ahorro de datos activado");

  return { lite: reasons.length > 0, signals: { memoryGb, cores, saveData }, reasons };
}
