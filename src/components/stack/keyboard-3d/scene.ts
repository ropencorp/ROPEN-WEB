import {
  CanvasTexture,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  LinearSRGBColorSpace,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  PCFSoftShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Raycaster,
  Scene,
  Shape,
  SRGBColorSpace,
  Vector2,
  WebGLRenderer,
} from "three";
import type { StackKey } from "@/data/stack";
import { keyIconDataUrl } from "../key-icons";

/**
 * Teclado 3D del stack, portado del prototipo (Three r128 por CDN) a three 0.167.
 *
 * Cambios por la migración:
 * - Color: desde r152 los colores hexadecimales se interpretan como sRGB y se pasan a
 *   lineal solos (ColorManagement), y la salida es sRGB por defecto. Equivale al
 *   convertSRGBToLinear() + outputEncoding = sRGBEncoding del prototipo.
 * - Texturas: texture.colorSpace = SRGBColorSpace (antes texture.encoding).
 * - Luces: desde r155 la iluminación es física y en r165 se quitó el modo anterior.
 *   Para direccionales y hemisféricas, la intensidad equivalente es la anterior × π.
 * - El prototipo solo convertía a lineal los colores de las teclas. La base y las luces
 *   pasaban su hex tal cual, que r128 tomaba como lineal (por eso la base se veía gris
 *   claro). Para respetar ese diseño, esos colores se declaran lineales con `linear()`.
 *   Verificado lado a lado con el prototipo.
 */

/** Color hex que el prototipo pasaba sin convertir: r128 lo tomaba como lineal. */
const linear = (hex: number) => new Color().setHex(hex, LinearSRGBColorSpace);

export type KeyboardOptions = {
  keys: StackKey[];
  /** Calidad liviana: resolución 1× y sin sombras. */
  lite: boolean;
  /** Sin giro por scroll ni flotación. El arrastre sigue: lo inicia el usuario. */
  reduced: boolean;
  /** Clic (o toque) en una tecla. */
  onPress: (key: string) => void;
  /** El puntero pasa sobre una tecla (como en el prototipo, también la "aprieta"). */
  onHover: (key: string) => void;
  /** Avisa si la escena bajó sola a calidad liviana por ir lenta. */
  onDowngrade?: () => void;
};

export type KeyboardScene = {
  press: (key: string) => void;
  setReduced: (reduced: boolean) => void;
  dispose: () => void;
};

const COLS = 6;
const ROWS = 3;
const SP = 1.16; // separación entre teclas
const KH = 0.42; // alto de la tecla
const LEGACY_TO_PHYSICAL = Math.PI;

/** Rectángulo de esquinas redondeadas centrado en el origen. */
function roundedRect(w: number, h: number, r: number) {
  const s = new Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** Familia real de una fuente cargada con next/font (variable CSS → nombre). */
function fontFamily(cssVar: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(cssVar).trim();
  return v ? `${v}, ${fallback}` : fallback;
}

export function createKeyboardScene(host: HTMLElement, opts: KeyboardOptions): KeyboardScene {
  let { lite, reduced } = opts;

  const renderer = new WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, lite ? 1 : 1.5));
  renderer.shadowMap.enabled = !lite;
  renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.outputColorSpace = SRGBColorSpace;
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  // Arrastrar en horizontal gira el teclado; el scroll vertical de la página sigue andando.
  Object.assign(canvas.style, { display: "block", width: "100%", height: "100%", touchAction: "pan-y", cursor: "grab" });
  host.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 100);

  scene.add(new HemisphereLight(linear(0xffffff), linear(0x1a2433), 0.85 * LEGACY_TO_PHYSICAL));
  const sun = new DirectionalLight(linear(0xffffff), 1.15 * LEGACY_TO_PHYSICAL);
  sun.position.set(-5, 10, 6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6 });
  scene.add(sun);
  const rim = new DirectionalLight(linear(0x9fc4ff), 0.45 * LEGACY_TO_PHYSICAL);
  rim.position.set(6, 4, -6);
  scene.add(rim);

  const group = new Group();
  scene.add(group);

  // Base del teclado
  const baseGeo = new ExtrudeGeometry(roundedRect(COLS * SP + 0.55, ROWS * SP + 0.55, 0.45), {
    depth: 0.5,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.06,
    bevelSegments: 3,
  });
  baseGeo.rotateX(-Math.PI / 2);
  const baseMat = new MeshStandardMaterial({ color: linear(0x1c1e23), roughness: 0.55, metalness: 0.15 });
  const base = new Mesh(baseGeo, baseMat);
  base.castShadow = base.receiveShadow = true;
  group.add(base);

  // Tecla: extruida y con la tapa un poco más angosta arriba
  const keyGeo = new ExtrudeGeometry(roundedRect(0.98, 0.98, 0.2), {
    depth: KH,
    bevelEnabled: true,
    bevelThickness: 0.1,
    bevelSize: 0.08,
    bevelSegments: 5,
    curveSegments: 8,
  });
  const pos = keyGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const z = pos.getZ(i);
    const f = 1 - 0.15 * Math.max(0, Math.min(1, z / (KH + 0.1)));
    pos.setX(i, pos.getX(i) * f);
    pos.setY(i, pos.getY(i) * f);
  }
  keyGeo.rotateX(-Math.PI / 2);
  keyGeo.computeVertexNormals();
  const topGeo = new PlaneGeometry(0.74, 0.74);

  const TOP = KH + 0.1;
  const keyMeshes = new Map<string, Mesh>();
  const meshes: Mesh[] = [];
  const disposables: { dispose: () => void }[] = [baseGeo, baseMat, keyGeo, topGeo];
  const headingFont = fontFamily("--font-space-grotesk", "sans-serif");
  const bodyFont = fontFamily("--font-inter", "sans-serif");
  const repaints: (() => void)[] = [];

  opts.keys.forEach((k, i) => {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const mat = new MeshStandardMaterial({ color: new Color(k.color), roughness: 0.32, metalness: 0.04 });
    const mesh = new Mesh(keyGeo, mat);
    mesh.castShadow = mesh.receiveShadow = true;

    // Tapa con ícono, sigla y letra dibujados en un canvas
    const cv = document.createElement("canvas");
    cv.width = cv.height = 256;
    const ctx = cv.getContext("2d")!;
    const tex = new CanvasTexture(cv);
    tex.colorSpace = SRGBColorSpace;
    tex.anisotropy = 4;
    let icon: HTMLImageElement | null = null;
    const paint = () => {
      const g = ctx.createRadialGradient(80, 60, 10, 128, 128, 200);
      g.addColorStop(0, "rgba(255,255,255,.28)");
      g.addColorStop(1, "rgba(0,0,0,.12)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = k.color;
      ctx.fillRect(0, 0, 256, 256);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);
      if (icon) ctx.drawImage(icon, 68, 48, 120, 120);
      ctx.fillStyle = "#fff";
      ctx.font = `700 34px ${headingFont}`;
      ctx.textAlign = "center";
      ctx.fillText(k.short.replace("</>", "LWC"), 128, 212);
      ctx.globalAlpha = 0.75;
      ctx.font = `600 26px ${bodyFont}`;
      ctx.textAlign = "left";
      ctx.fillText(k.key, 22, 40);
      ctx.globalAlpha = 1;
      tex.needsUpdate = true;
    };
    paint();
    repaints.push(paint);
    const img = new Image();
    img.onload = () => {
      icon = img;
      paint();
    };
    img.src = keyIconDataUrl(k.key);

    const topMat = new MeshStandardMaterial({ map: tex, roughness: 0.3 });
    const top = new Mesh(topGeo, topMat);
    top.rotation.x = -Math.PI / 2;
    top.position.y = TOP + 0.002;
    top.receiveShadow = true;
    mesh.add(top);

    mesh.position.set((col - (COLS - 1) / 2) * SP, 0.66, (row - (ROWS - 1) / 2) * SP);
    mesh.userData = { k: k.key, y0: mesh.position.y, y: mesh.position.y };
    group.add(mesh);
    keyMeshes.set(k.key, mesh);
    meshes.push(mesh);
    disposables.push(mat, topMat, tex);
  });

  // Repintar las tapas cuando terminan de cargar las fuentes
  document.fonts?.ready.then(() => repaints.forEach((p) => p()));

  const pressTimers = new Set<ReturnType<typeof setTimeout>>();
  const press = (key: string) => {
    const m = keyMeshes.get(key);
    if (!m) return;
    m.userData.y = m.userData.y0 - 0.28;
    const t = setTimeout(() => {
      m.userData.y = m.userData.y0;
      pressTimers.delete(t);
    }, 170);
    pressTimers.add(t);
  };

  // Selección con el puntero
  const ray = new Raycaster();
  const ndc = new Vector2();
  const pick = (e: PointerEvent | MouseEvent): string | null => {
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(meshes, true)[0];
    let o: Object3D | null = hit?.object ?? null;
    while (o && !o.userData.k) o = o.parent;
    return o ? (o.userData.k as string) : null;
  };

  // Arrastre con inercia
  let dragging = false;
  let moved = 0;
  let lx = 0;
  let ly = 0;
  let oy = 0;
  let ox = 0;
  let vy = 0;
  let vx = 0;
  let hovered: string | null = null;

  const onDown = (e: PointerEvent) => {
    dragging = true;
    moved = 0;
    lx = e.clientX;
    ly = e.clientY;
    vy = vx = 0;
    canvas.setPointerCapture(e.pointerId);
    canvas.style.cursor = "grabbing";
  };
  const onMove = (e: PointerEvent) => {
    if (dragging) {
      const dx = e.clientX - lx;
      const dy = e.clientY - ly;
      lx = e.clientX;
      ly = e.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      vy = dx * 0.008;
      vx = dy * 0.005;
      oy += vy;
      ox = Math.max(-0.6, Math.min(0.5, ox + vx));
      return;
    }
    if (e.pointerType !== "mouse") return;
    const k = pick(e);
    if (k && k !== hovered) opts.onHover(k);
    hovered = k;
  };
  const onUp = () => {
    dragging = false;
    canvas.style.cursor = "grab";
  };
  const onLeave = () => {
    hovered = null;
  };
  const onClick = (e: MouseEvent) => {
    if (moved > 6) return;
    const k = pick(e);
    if (k) opts.onPress(k);
  };
  const onDblClick = () => {
    oy = ox = vy = vx = 0;
  };
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);
  canvas.addEventListener("pointerleave", onLeave);
  canvas.addEventListener("click", onClick);
  canvas.addEventListener("dblclick", onDblClick);

  // Cámara que encuadra el teclado según el tamaño del contenedor
  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const t = Math.tan((camera.fov * Math.PI) / 360);
    const R = 5.3;
    const d = Math.max(R / (t * camera.aspect), (R * 0.72) / t) * 1.1;
    camera.position.set(0, d * 0.74, d * 0.67);
    camera.lookAt(0, -0.2, 0);
    camera.updateProjectionMatrix();
    if (!running) renderer.render(scene, camera);
  };
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  // Medición: si los primeros cuadros van lentos, baja a calidad liviana.
  // Es lo que corrige la detección inicial donde faltan señales (Safari, Firefox).
  const SAMPLE_FRAMES = 90;
  const SLOW_FRAME_MS = 28; // < ~35 cuadros por segundo
  const samples: number[] = [];
  let lastT = 0;
  const measureAndDowngrade = (t: number) => {
    if (lite || samples.length >= SAMPLE_FRAMES) return;
    if (lastT) samples.push(t - lastT);
    lastT = t;
    if (samples.length < SAMPLE_FRAMES) return;
    const sorted = [...samples].sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)];
    if (median > SLOW_FRAME_MS) {
      lite = true;
      renderer.setPixelRatio(1);
      renderer.shadowMap.enabled = false;
      scene.traverse((o) => {
        if (o instanceof Mesh) (o.material as MeshStandardMaterial).needsUpdate = true;
      });
      resize();
      opts.onDowngrade?.();
    }
  };

  // Animación: solo con la escena en pantalla y la pestaña visible
  let raf = 0;
  let running = false;
  let onScreen = false;
  const tick = (t: number) => {
    raf = requestAnimationFrame(tick);
    measureAndDowngrade(t);
    const r = host.getBoundingClientRect();
    const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight));
    if (!dragging) {
      oy += vy;
      ox += vx;
      vy *= 0.93;
      vx *= 0.9;
      if (Math.abs(vy) < 0.0005) oy *= 0.985;
      if (Math.abs(vx) < 0.0005) ox *= 0.97;
    }
    group.rotation.y = -0.55 + (reduced ? 0 : p * 0.7) + oy;
    group.rotation.x = (reduced ? 0 : p * 0.22) + ox;
    group.rotation.z = reduced ? 0 : p * 0.08;
    group.position.y = reduced ? 0 : Math.sin(t / 900) * 0.12 - p * 0.4;
    meshes.forEach((m) => {
      m.position.y += (m.userData.y - m.position.y) * 0.35;
    });
    renderer.render(scene, camera);
  };
  const sync = () => {
    const should = onScreen && document.visibilityState === "visible";
    if (should && !running) {
      running = true;
      lastT = 0; // no contar la pausa como un cuadro lento
      raf = requestAnimationFrame(tick);
    } else if (!should && running) {
      running = false;
      cancelAnimationFrame(raf);
    }
  };
  const io = new IntersectionObserver(([e]) => {
    onScreen = e.isIntersecting;
    sync();
  });
  io.observe(host);
  document.addEventListener("visibilitychange", sync);
  resize();

  return {
    press,
    setReduced: (v) => {
      reduced = v;
    },
    dispose: () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", sync);
      pressTimers.forEach(clearTimeout);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("click", onClick);
      canvas.removeEventListener("dblclick", onDblClick);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      canvas.remove();
    },
  };
}
