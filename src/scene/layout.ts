import type { ArtSpec, Creature } from '../data/schema';
import { CREATURES } from '../data/creatures';
import { depthToDocY } from '../lib/depthMap';
import { avgLength } from '../lib/units';
import { artAspect } from '../creatures/art';
import { rng } from '../creatures/art/util';

/** Bottom-dwelling / attached animals: they sit on rock ledges instead of swimming. */
export function isBenthic(a: ArtSpec): boolean {
  if (a.plan === 'other') return !['plankton', 'diatom'].includes(a.variant) && !(a.variant === 'sea-cucumber' && a.glow);
  if (a.plan === 'crab') return true;
  if (a.plan === 'shell') return !['sea-angel', 'sea-butterfly', 'nautilus'].includes(a.variant);
  if (a.plan === 'eel') return a.variant === 'garden';
  if (a.plan === 'angler') return a.variant === 'frogfish' || a.variant === 'monkfish';
  if (a.plan === 'fish') return a.variant === 'tripod';
  return false;
}

/** Drifters move gently up/down rather than swimming across. */
export function isDrifter(a: ArtSpec): boolean {
  return a.plan === 'jelly' || a.plan === 'comb' || a.plan === 'siphonophore' || (a.plan === 'other' && (a.variant === 'plankton' || a.variant === 'diatom')) || (a.plan === 'shrimp' && a.variant === 'copepod');
}

/** On-screen width (px) from real length: compressed so tiny & huge both read well. NOT to scale. */
export function displayWidth(c: Creature, vw: number): number {
  const L = Math.max(0.0005, avgLength(c.size.lengthM));
  const scale = Math.max(0.62, Math.min(1.1, vw / 1100));
  let px = 52 * Math.pow(L / 0.05, 0.33);
  if (c.art.plan === 'jelly' || c.art.plan === 'comb' || c.art.plan === 'octopus') px *= 0.85;
  // Deep animals are mostly small; enlarge them so they read well in the dark.
  if (c.displayDepth > 200) px *= 1.3;
  px = Math.max(c.displayDepth > 200 ? 92 : 70, Math.min(440, px)) * scale;
  return Math.min(px, vw * 0.86);
}

export interface Placement {
  c: Creature;
  docY: number; // centre y in document px
  x: number; // left px
  w: number;
  h: number;
  benthic: boolean;
  drifter: boolean;
  side: 'left' | 'right';
  swimDx: number; // px amplitude
  swimDur: number; // s
  delay: number; // s
}

export function computeLayout(vw: number, vh: number): Placement[] {
  const out: Placement[] = [];
  let prevX = -1;
  let prevY = -1e9;
  let prevSide: 'left' | 'right' = 'right';
  for (const c of CREATURES) {
    const r = rng(c.id);
    const aspect = artAspect(c.art);
    let w = displayWidth(c, vw);
    let h = w / aspect;
    if (h > vh * 0.55) {
      h = vh * 0.55;
      w = h * aspect;
    }
    const benthic = isBenthic(c.art);
    const drifter = isDrifter(c.art);
    const docY = depthToDocY(c.displayDepth, vh);
    let x: number;
    let side: 'left' | 'right';
    if (benthic) {
      side = prevSide === 'left' ? 'right' : 'left';
      prevSide = side;
      x = side === 'left' ? Math.max(8, vw * 0.03) : vw - w - Math.max(48, vw * 0.05);
    } else {
      let fx = r();
      if (Math.abs(docY - prevY) < vh * 0.6 && Math.abs(fx - prevX) < 0.35) fx = (fx + 0.5) % 1;
      prevX = fx;
      prevY = docY;
      const free = Math.max(0, vw - w);
      x = free * (0.06 + fx * 0.88);
      side = x + w / 2 < vw / 2 ? 'left' : 'right';
    }
    const maxDx = Math.max(0, Math.min(vw * 0.22, (vw - w) / 2));
    const swimDx = benthic || drifter ? 0 : (r() < 0.5 ? -1 : 1) * maxDx * (0.5 + r() * 0.5);
    out.push({
      c,
      docY,
      x,
      w,
      h,
      benthic,
      drifter,
      side,
      swimDx,
      swimDur: 16 + r() * 18 + w / 30,
      delay: -r() * 30,
    });
  }
  return out;
}
