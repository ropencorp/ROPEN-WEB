"use client";

import { cn } from "@/lib/utils";
import type { StackKey } from "@/data/stack";
import { keyIcons } from "./key-icons";

type Props = {
  keys: StackKey[];
  /** Tecla recién apretada, para la animación. */
  pressed: string | null;
  /** Con el teclado 3D activo, este queda solo para teclado y lectores de pantalla. */
  hidden: boolean;
  onPress: (key: string) => void;
  onHover: (key: string) => void;
};

/**
 * Teclado CSS del prototipo, con 18 botones reales. Es el respaldo sin WebGL y lo
 * que se ve mientras carga el 3D. Con el 3D activo queda oculto a la vista pero
 * accesible: al enfocar un botón se aprieta la tecla 3D y cambia el panel.
 */
export default function CssKeyboard({ keys, pressed, hidden, onPress, onHover }: Props) {
  return (
    <div
      role="group"
      aria-label="Teclado del stack"
      className={cn(
        "rc-pad grid grid-cols-[repeat(6,42px)] gap-[7px] rounded-[24px] p-3.5 md:grid-cols-[repeat(6,58px)] md:gap-3 md:px-6 md:pb-[30px] md:pt-6",
        hidden && "sr-only"
      )}
    >
      {keys.map((k) => (
        <button
          key={k.key}
          type="button"
          aria-label={`${k.name} (tecla ${k.key})`}
          onClick={() => onPress(k.key)}
          onFocus={() => onHover(k.key)}
          onMouseEnter={() => onHover(k.key)}
          className={cn("rc-cap", pressed === k.key && "is-on")}
          style={{ "--c": k.color } as React.CSSProperties}
        >
          <small aria-hidden="true">{k.key}</small>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            dangerouslySetInnerHTML={{ __html: keyIcons[k.key] ?? "" }}
          />
          <em aria-hidden="true">{k.short}</em>
        </button>
      ))}
    </div>
  );
}
