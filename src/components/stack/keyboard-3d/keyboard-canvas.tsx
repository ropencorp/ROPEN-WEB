"use client";

import { useEffect, useRef } from "react";
import type { StackKey } from "@/data/stack";
import { detectDeviceTier } from "@/lib/device-tier";
import { createKeyboardScene, type KeyboardScene } from "./scene";

export type KeyboardCanvasProps = {
  keys: StackKey[];
  reduced: boolean;
  onPress: (key: string) => void;
  onHover: (key: string) => void;
  /** La escena está lista (o se desmontó, con null). */
  onReady: (scene: KeyboardScene | null) => void;
  /** Falló WebGL o la escena: queda el teclado CSS. */
  onFail: () => void;
};

/** Monta la escena de Three en un div. Este módulo (y three) se cargan aparte. */
export default function KeyboardCanvas({ keys, reduced, onPress, onHover, onReady, onFail }: KeyboardCanvasProps) {
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<KeyboardScene | null>(null);
  // Los manejadores pueden cambiar entre renders; la escena siempre llama a los últimos.
  const handlers = useRef({ onPress, onHover });
  handlers.current = { onPress, onHover };

  useEffect(() => {
    if (!host.current) return;
    try {
      const tier = detectDeviceTier();
      scene.current = createKeyboardScene(host.current, {
        keys,
        lite: tier.lite,
        reduced,
        onPress: (k) => handlers.current.onPress(k),
        onHover: (k) => handlers.current.onHover(k),
      });
      host.current.dataset.tier = tier.lite ? "lite" : "full";
      onReady(scene.current);
    } catch {
      onFail();
    }
    return () => {
      scene.current?.dispose();
      scene.current = null;
      onReady(null);
    };
    // La escena se crea una sola vez; reduced se actualiza abajo sin recrearla.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    scene.current?.setReduced(reduced);
  }, [reduced]);

  return <div ref={host} className="pointer-events-auto absolute inset-0" />;
}
