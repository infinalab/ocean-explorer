import type { ReactNode } from 'react';

/** Visual state toggled by behaviors (inflate, lure, color change, ...). */
export interface ArtState {
  inflated?: boolean;
  lureOn?: boolean;
  /** 0..1 phase used by color-changing animals. */
  colorPhase?: number;
  ink?: boolean;
  teeth?: boolean;
  flash?: boolean;
}

export interface Ctx {
  /** Unique id prefix for gradients in this instance. */
  id: string;
  st: ArtState;
}

export interface Rendered {
  w: number;
  h: number;
  body: ReactNode;
}

/* ---------------- color helpers ---------------- */
function parse(hex: string): [number, number, number] {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
const toHex = (r: number, g: number, b: number) =>
  '#' + [r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');

/** amt > 0 lightens towards white, < 0 darkens towards black. */
export function shade(hex: string, amt: number): string {
  const [r, g, b] = parse(hex);
  if (amt >= 0) return toHex(r + (255 - r) * amt, g + (255 - g) * amt, b + (255 - b) * amt);
  return toHex(r * (1 + amt), g * (1 + amt), b * (1 + amt));
}

export function mix(a: string, b: string, t: number): string {
  const A = parse(a);
  const B = parse(b);
  return toHex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
}

export const outlineOf = (hex: string) => shade(hex, -0.45);

/* ---------------- shared defs & primitives ---------------- */

/** Vertical body gradient (back → belly) + soft highlight. */
export function BodyGrad({ id, top, bottom, angle = 90 }: { id: string; top: string; bottom: string; angle?: number }) {
  const rad = (angle * Math.PI) / 180;
  return (
    <linearGradient id={id} x1={0.5 - Math.cos(rad) / 2} y1={0.5 - Math.sin(rad) / 2} x2={0.5 + Math.cos(rad) / 2} y2={0.5 + Math.sin(rad) / 2}>
      <stop offset="0" stopColor={shade(top, -0.08)} />
      <stop offset="0.45" stopColor={top} />
      <stop offset="1" stopColor={bottom} />
    </linearGradient>
  );
}

export function RadialGlowDef({ id, color }: { id: string; color: string }) {
  return (
    <radialGradient id={id}>
      <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
      <stop offset="0.25" stopColor={color} stopOpacity="0.9" />
      <stop offset="1" stopColor={color} stopOpacity="0" />
    </radialGradient>
  );
}

/** A friendly eye: iris + pupil + catch-light. */
export function Eye({ x, y, r, iris = '#1d1d24', ring, tube }: { x: number; y: number; r: number; iris?: string; ring?: string; tube?: boolean }) {
  if (tube)
    return (
      <g>
        <ellipse cx={x} cy={y} rx={r * 0.8} ry={r * 1.3} fill="#5fe08a" stroke="#1d6b3b" strokeWidth={1} />
        <circle cx={x} cy={y - r * 0.8} r={r * 0.45} fill="#0b2a14" />
      </g>
    );
  return (
    <g className="eye">
      <circle cx={x} cy={y} r={r} fill={ring ?? '#f4f1e6'} stroke="rgba(0,0,0,0.35)" strokeWidth={Math.max(0.6, r * 0.12)} />
      <circle cx={x - r * 0.12} cy={y} r={r * 0.68} fill={iris} />
      <circle cx={x - r * 0.3} cy={y - r * 0.28} r={r * 0.26} fill="#fff" />
    </g>
  );
}

/** Bioluminescent glow dot (radial gradient, cheap — no SVG filter). */
export function Glow({ x, y, r, gid, on = true, className }: { x: number; y: number; r: number; gid: string; on?: boolean; className?: string }) {
  if (!on) return null;
  return <circle className={`glow ${className ?? ''}`} cx={x} cy={y} r={r} fill={`url(#${gid})`} />;
}

/** Smooth closed path through points (Catmull-Rom → Bézier). */
export function smoothPath(pts: [number, number][], closed = true, tension = 0.5): string {
  if (pts.length < 2) return '';
  const p = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < p.length - 2; i++) {
    const [x0, y0] = p[i - 1];
    const [x1, y1] = p[i];
    const [x2, y2] = p[i + 1];
    const [x3, y3] = p[i + 2];
    const t = tension / 3;
    d += ` C${(x1 + (x2 - x0) * t).toFixed(1)},${(y1 + (y2 - y0) * t).toFixed(1)} ${(x2 - (x3 - x1) * t).toFixed(1)},${(y2 - (y3 - y1) * t).toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
  }
  return closed ? d + 'Z' : d;
}

/** Wavy line (for tentacles) from (x,y) going down `len` with amplitude `amp`. */
export function wavy(x: number, y: number, len: number, amp: number, waves = 2, dir: 1 | -1 = 1): string {
  const seg = len / (waves * 2);
  let d = `M${x},${y}`;
  for (let i = 0; i < waves * 2; i++) {
    const sx = (i % 2 === 0 ? amp : -amp) * dir;
    d += ` q${sx},${seg / 2} 0,${seg}`;
  }
  return d;
}

/** Deterministic pseudo-random from a string seed (stable spots/patterns). */
export function rng(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
