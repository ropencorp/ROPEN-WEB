import type { ReactNode } from "react";
import type { CloudArtKind } from "@/data/clouds";

/**
 * Ilustraciones SVG de las diapositivas de CloudDialog, portadas del prototipo.
 * Todas usan un viewBox de 320x200 y el color de cada nube.
 */

const BG = "#04070e";
const LINE = "rgba(120,160,210,.18)";
const SOFT = "#9fb0c6";
const INK = "#eaf1fa";

type SvgProps = { label: string; children: ReactNode };

const Svg = ({ label, children }: SvgProps) => (
  <svg
    viewBox="0 0 320 200"
    role="img"
    aria-label={label}
    className="h-auto w-full rounded-xl bg-[rgba(14,26,46,.62)]"
  >
    {children}
  </svg>
);

/** Ventana de aplicación con barra del color de la nube. */
const Frame = ({ color, children }: { color: string; children: ReactNode }) => (
  <>
    <rect x={10} y={10} width={300} height={180} rx={10} fill={BG} stroke={LINE} />
    <rect x={10} y={10} width={300} height={24} rx={10} fill={color} />
    <rect x={10} y={24} width={300} height={10} fill={color} />
    {[24, 34, 44].map((cx) => (
      <circle key={cx} cx={cx} cy={22} r={3} fill="#fff" opacity={0.7} />
    ))}
    {children}
  </>
);

const mocks: Record<CloudArtKind, (c: string) => ReactNode> = {
  pipe: (c) =>
    [0, 1, 2, 3].map((i) => {
      const x = 24 + i * 72;
      return (
        <g key={i}>
          <rect x={x} y={46} width={62} height={8} rx={3} fill={LINE} />
          {Array.from({ length: 4 - i }, (_, j) => (
            <rect
              key={j}
              x={x}
              y={62 + j * 30}
              width={62}
              height={24}
              rx={5}
              fill={j ? LINE : c}
              opacity={j ? 1 : 0.85}
            />
          ))}
        </g>
      );
    }),
  tickets: (c) =>
    [0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <rect x={24} y={46 + i * 28} width={200} height={20} rx={5} fill={LINE} />
        <rect x={236} y={49 + i * 28} width={58} height={14} rx={7} fill={i % 2 ? "#3fb8af" : c} />
      </g>
    )),
  journey: (c) => (
    <>
      <path
        d="M40 120 C90 60 140 60 160 110 S240 160 280 90"
        stroke={c}
        strokeWidth={4}
        fill="none"
      />
      {[
        [40, 120],
        [110, 74],
        [160, 110],
        [220, 140],
        [280, 90],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r={12} fill={BG} stroke={c} strokeWidth={4} />
      ))}
    </>
  ),
  profile: (c) => (
    <>
      {[
        [40, 60],
        [220, 60],
        [40, 140],
        [220, 140],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <line x1={x + 30} y1={y + 12} x2={160} y2={110} stroke={LINE} strokeWidth={3} />
          <rect x={x} y={y} width={60} height={24} rx={6} fill={LINE} />
        </g>
      ))}
      <circle cx={160} cy={110} r={28} fill={c} />
      <circle cx={160} cy={102} r={8} fill="#fff" />
      <path d="M146 124a14 10 0 0 1 28 0" fill="#fff" />
    </>
  ),
  agent: (c) =>
    (
      [
        [24, 46, 170, c],
        [126, 82, 170, LINE],
        [24, 118, 140, c],
        [126, 154, 170, LINE],
      ] as const
    ).map(([x, y, w, fill]) => (
      <rect key={y} x={x} y={y} width={w} height={28} rx={12} fill={fill} />
    )),
  portal: (c) => (
    <>
      <rect x={24} y={44} width={272} height={40} rx={6} fill={c} opacity={0.85} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={24 + i * 92} y={94} width={84} height={82} rx={8} fill={LINE} />
          <rect x={32 + i * 92} y={156} width={50} height={10} rx={5} fill={c} />
        </g>
      ))}
    </>
  ),
  shop: (c) =>
    [0, 1, 2, 3, 4, 5].map((i) => {
      const x = 24 + (i % 3) * 92;
      const y = 44 + Math.floor(i / 3) * 70;
      return (
        <g key={i}>
          <rect x={x} y={y} width={84} height={62} rx={8} fill={LINE} />
          <rect x={x + 8} y={y + 46} width={30} height={8} rx={4} fill={c} />
        </g>
      );
    }),
  mesh: (c) => {
    const n = [
      [60, 70],
      [160, 60],
      [260, 70],
      [90, 150],
      [230, 150],
      [160, 110],
    ];
    const links = [
      [0, 5],
      [1, 5],
      [2, 5],
      [3, 5],
      [4, 5],
      [0, 3],
      [2, 4],
    ];
    return (
      <>
        {links.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={n[a][0]}
            y1={n[a][1]}
            x2={n[b][0]}
            y2={n[b][1]}
            stroke={c}
            strokeWidth={3}
            opacity={0.6}
          />
        ))}
        {n.map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={i === 5 ? 18 : 12}
            fill={i === 5 ? c : BG}
            stroke={c}
            strokeWidth={3}
          />
        ))}
      </>
    );
  },
  chart: (c) =>
    [40, 62, 54, 84, 98, 120].map((h, i) => (
      <rect key={i} x={34 + i * 44} y={178 - h} width={28} height={h} rx={4} fill={i === 5 ? c : LINE} />
    )),
  chat: (c) => (
    <>
      <rect x={10} y={34} width={80} height={156} fill={LINE} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={20} y={48 + i * 22} width={50 - i * 6} height={10} rx={5} fill={i ? BG : c} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle cx={116} cy={60 + i * 44} r={12} fill={c} opacity={1 - i * 0.25} />
          <rect x={136} y={50 + i * 44} width={150 - i * 30} height={20} rx={6} fill={LINE} />
        </g>
      ))}
    </>
  ),
};

/** Diapositiva 1: pantalla esquemática de lo que resuelve la nube. */
export const MockArt = ({ kind, color, label }: { kind: CloudArtKind; color: string; label: string }) => (
  <Svg label={label}>
    <Frame color={color}>{mocks[kind](color)}</Frame>
  </Svg>
);

/** Diapositiva 2: los cuatro pasos de la implementación sobre una línea. */
export const StepsArt = ({ color, steps }: { color: string; steps: string[] }) => (
  <Svg label={`Pasos: ${steps.join(", ")}`}>
    <line x1={50} y1={100} x2={270} y2={100} stroke={LINE} strokeWidth={4} />
    {steps.map((t, i) => {
      const x = 50 + i * 73;
      return (
        <g key={t}>
          <circle cx={x} cy={100} r={20} fill={color} />
          <text x={x} y={106} textAnchor="middle" fill="#fff" fontSize={16} fontWeight={700}>
            {i + 1}
          </text>
          <text x={x} y={144} textAnchor="middle" fill={SOFT} fontSize={12}>
            {t}
          </text>
        </g>
      );
    })}
  </Svg>
);

/** Diapositiva 3: la nube al centro y sus integraciones alrededor. */
export const HubArt = ({ color, name, items }: { color: string; name: string; items: string[] }) => (
  <Svg label={`${name} conectada con ${items.join(", ")}`}>
    {items.map((t, i) => {
      const a = (Math.PI * 2 * i) / items.length - Math.PI / 2;
      const x = 160 + Math.cos(a) * 112;
      const y = 100 + Math.sin(a) * 64;
      return (
        <g key={t}>
          <line x1={160} y1={100} x2={x} y2={y} stroke={color} strokeWidth={2} opacity={0.5} />
          <rect x={x - 40} y={y - 14} width={80} height={28} rx={8} fill={BG} stroke={LINE} />
          <text x={x} y={y + 5} textAnchor="middle" fill={INK} fontSize={12}>
            {t}
          </text>
        </g>
      );
    })}
    <circle cx={160} cy={100} r={30} fill={color} />
    <text x={160} y={104} textAnchor="middle" fill="#fff" fontSize={11} fontWeight={700}>
      {name.split(" ")[0]}
    </text>
  </Svg>
);
