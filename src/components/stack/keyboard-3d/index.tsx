"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import type { KeyboardCanvasProps } from "./keyboard-canvas";

// three va en un chunk aparte: no suma al JS inicial de la home.
const KeyboardCanvas = dynamic(() => import("./keyboard-canvas"), { ssr: false });

/** Si el chunk de three no llega (red caída) o la escena falla al montar, queda el teclado CSS. */
class Fallback extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Teclado 3D con carga diferida: baja three cuando la sección está a ~700 px de
 * entrar en pantalla, y solo si hay WebGL. Si no, queda el teclado CSS.
 */
export default function Keyboard3D(props: KeyboardCanvasProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const { onFail } = props;

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    if (!hasWebGL()) {
      onFail();
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setLoad(true);
      },
      { rootMargin: "700px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [onFail]);

  // Sin escena, el contenedor no tapa los clics del teclado CSS.
  return (
    <div ref={wrap} className="pointer-events-none absolute inset-0">
      {load && (
        <Fallback onFail={onFail}>
          <KeyboardCanvas {...props} />
        </Fallback>
      )}
    </div>
  );
}
