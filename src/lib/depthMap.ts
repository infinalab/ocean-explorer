/**
 * Piecewise-linear mapping between depth (m) and "world" position measured in
 * viewport heights (vh units). Shallow water gets proportionally more space so
 * there is lots to explore near the surface, and deep plains don't drag.
 *
 * Tune the descent by editing SEGMENTS only.
 */
import { MAX_DEPTH } from '../data/zones';

/** [depth at segment end (m), height of segment (viewport heights)] */
const SEGMENTS: ReadonlyArray<readonly [number, number]> = [
  [200, 24], // Sunlight: 0–200 m
  [1000, 20], // Twilight
  [4000, 17], // Midnight
  [6000, 7], // Abyssal
  [MAX_DEPTH, 13], // Hadal (trench)
];

interface Knot {
  depth: number;
  vh: number;
}

const KNOTS: Knot[] = (() => {
  const k: Knot[] = [{ depth: 0, vh: 0 }];
  for (const [d, h] of SEGMENTS) k.push({ depth: d, vh: k[k.length - 1].vh + h });
  return k;
})();

/** Total world height in viewport heights (depth 0 → MAX_DEPTH). */
export const WORLD_VH = KNOTS[KNOTS.length - 1].vh;

/** Depth (m) → world offset (vh). Clamped. */
export function depthToVh(depth: number): number {
  if (depth <= 0) return 0;
  if (depth >= MAX_DEPTH) return WORLD_VH;
  for (let i = 1; i < KNOTS.length; i++) {
    const a = KNOTS[i - 1];
    const b = KNOTS[i];
    if (depth <= b.depth) return a.vh + ((depth - a.depth) / (b.depth - a.depth)) * (b.vh - a.vh);
  }
  return WORLD_VH;
}

/** World offset (vh) → depth (m). Clamped. */
export function vhToDepth(vh: number): number {
  if (vh <= 0) return 0;
  if (vh >= WORLD_VH) return MAX_DEPTH;
  for (let i = 1; i < KNOTS.length; i++) {
    const a = KNOTS[i - 1];
    const b = KNOTS[i];
    if (vh <= b.vh) return a.depth + ((vh - a.vh) / (b.vh - a.vh)) * (b.depth - a.depth);
  }
  return MAX_DEPTH;
}

/** Metres of depth per viewport height at a given depth (local scale). */
export function metresPerVh(depth: number): number {
  for (let i = 1; i < KNOTS.length; i++) {
    const a = KNOTS[i - 1];
    const b = KNOTS[i];
    if (depth < b.depth || i === KNOTS.length - 1) return (b.depth - a.depth) / (b.vh - a.vh);
  }
  return 1;
}

/**
 * Page layout: the depth readout refers to the viewport centre line.
 * Document = [half-screen sky][world][half-screen bottom]. With scrollY in vh:
 *   depthAtCentre = vhToDepth(scrollY / vh)
 * so scrollY (px) = depthToVh(d) * vh.
 */
export const SKY_VH = 0.5;
export const BOTTOM_VH = 0.5;
export const DOCUMENT_VH = SKY_VH + WORLD_VH + BOTTOM_VH;

/** Document y (px) of a given depth. */
export const depthToDocY = (depth: number, vhPx: number) => (SKY_VH + depthToVh(depth)) * vhPx;
/** Depth at the viewport centre for a given scrollY. */
export const scrollToDepth = (scrollY: number, vhPx: number) => vhToDepth(scrollY / vhPx);
/** scrollY that centres a given depth. */
export const depthToScroll = (depth: number, vhPx: number) => depthToVh(depth) * vhPx;
