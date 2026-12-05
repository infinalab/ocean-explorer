/**
 * The "camera": maps native document scroll to ocean depth, once per frame.
 * Visual-only values are written as CSS custom properties on <html> (no React
 * re-render); React consumers subscribe to `cameraStore`.
 */
import { createStore } from '../lib/store';
import { scrollToDepth, depthToScroll, DOCUMENT_VH, vhToDepth } from '../lib/depthMap';
import { sunlightFraction } from '../lib/physics';
import { MAX_DEPTH } from '../data/zones';
import { setAmbientDepth } from '../lib/audio';

export interface CameraState {
  depth: number; // at viewport centre (m)
  scrollY: number;
  vh: number; // viewport height px (stable, ignores mobile URL-bar jitter)
  vw: number;
}

const initVh = typeof window !== 'undefined' ? window.innerHeight : 800;
const initVw = typeof window !== 'undefined' ? window.innerWidth : 1200;

export const cameraStore = createStore<CameraState>({ depth: 0, scrollY: 0, vh: initVh, vw: initVw });

/* Water color ramp by depth: [depth, rgb] */
const RAMP: ReadonlyArray<readonly [number, [number, number, number]]> = [
  [0, [77, 208, 225]],
  [40, [32, 160, 205]],
  [120, [16, 104, 168]],
  [200, [10, 70, 130]],
  [500, [7, 40, 88]],
  [1000, [5, 20, 52]],
  [2000, [3, 12, 34]],
  [4000, [2, 8, 22]],
  [6000, [2, 5, 15]],
  [MAX_DEPTH, [1, 3, 10]],
];

export function waterColor(depth: number): string {
  let i = 1;
  while (i < RAMP.length - 1 && depth > RAMP[i][0]) i++;
  const [d0, c0] = RAMP[i - 1];
  const [d1, c1] = RAMP[i];
  const t = Math.max(0, Math.min(1, (depth - d0) / (d1 - d0)));
  const c = c0.map((v, k) => Math.round(v + (c1[k] - v) * t));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

/** 0 (bright) .. 1 (fully dark): drives flashlight & glow emphasis. */
export const darknessAt = (depth: number) => Math.max(0, Math.min(1, (depth - 150) / 850));

let started = false;
let ticking = false;
let lastBucket = -1;

function frame() {
  ticking = false;
  const vh = cameraStore.get().vh;
  const scrollY = window.scrollY;
  const depth = scrollToDepth(scrollY, vh);
  const root = document.documentElement.style;
  const topDepth = vhToDepth((scrollY - vh * 0.5) / vh);
  const botDepth = vhToDepth((scrollY + vh * 0.5) / vh);
  root.setProperty('--water-top', waterColor(topDepth));
  root.setProperty('--water-bot', waterColor(botDepth));
  root.setProperty('--sun', sunlightFraction(depth * 0.6).toFixed(3));
  root.setProperty('--dark', darknessAt(depth).toFixed(3));
  root.setProperty('--sky-shift', `${Math.min(scrollY, vh)}px`);
  const bucket = Math.round(depth);
  if (bucket !== lastBucket || cameraStore.get().scrollY !== scrollY) {
    lastBucket = bucket;
    cameraStore.set((s) => ({ ...s, depth, scrollY }));
    setAmbientDepth(depth);
  }
}

function onScroll() {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(frame);
  }
}

let resizeTimer: ReturnType<typeof setTimeout> | undefined;
function onResize() {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const { depth, vh: oldVh, vw: oldVw } = cameraStore.get();
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    // Ignore small height changes from mobile browser chrome showing/hiding.
    const heightChanged = Math.abs(vh - oldVh) > 120 || vw !== oldVw;
    if (!heightChanged) return;
    cameraStore.set((s) => ({ ...s, vh, vw }));
    document.documentElement.style.setProperty('--vhpx', `${vh}px`);
    requestAnimationFrame(() => window.scrollTo(0, depthToScroll(depth, vh)));
  }, 150);
}

export function startCamera() {
  if (started) return;
  started = true;
  document.documentElement.style.setProperty('--vhpx', `${cameraStore.get().vh}px`);
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  frame();
}

export const documentHeight = (vh: number) => DOCUMENT_VH * vh;

/* ---------------- programmatic movement (auto-descent, jumps, tours) ---------------- */

let anim: number | null = null;
export const autoStore = createStore<{ running: boolean; speed: number }>({ running: false, speed: 1 });

export function stopMotion() {
  if (anim != null) cancelAnimationFrame(anim);
  anim = null;
  if (autoStore.get().running) autoStore.set((s) => ({ ...s, running: false }));
}

/** Smoothly travel to a depth. Duration scales with distance (capped). */
export function glideToDepth(target: number, opts: { reduced?: boolean; onDone?: () => void; maxMs?: number } = {}) {
  stopMotion();
  const { vh } = cameraStore.get();
  const from = window.scrollY;
  const to = depthToScroll(Math.max(0, Math.min(MAX_DEPTH, target)), vh);
  const dist = Math.abs(to - from);
  if (opts.reduced || dist < 2) {
    window.scrollTo(0, to);
    opts.onDone?.();
    return;
  }
  const dur = Math.min(opts.maxMs ?? 4500, 600 + (dist / vh) * 220);
  const t0 = performance.now();
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / dur);
    window.scrollTo(0, from + (to - from) * ease(t));
    if (t < 1) anim = requestAnimationFrame(step);
    else {
      anim = null;
      opts.onDone?.();
    }
  };
  anim = requestAnimationFrame(step);
}

/** Continuous gentle descent. speed: viewport heights per ~10 s. */
export function startAutoDescent(speed = autoStore.get().speed) {
  stopMotion();
  autoStore.set({ running: true, speed });
  let last = performance.now();
  const step = (now: number) => {
    const dt = Math.min(64, now - last);
    last = now;
    const { vh } = cameraStore.get();
    const max = documentHeight(vh) - vh;
    const y = window.scrollY + (vh * speed * 0.1 * dt) / 1000;
    window.scrollTo(0, Math.min(max, y));
    if (y >= max - 1) {
      stopMotion();
      return;
    }
    anim = requestAnimationFrame(step);
  };
  anim = requestAnimationFrame(step);
}

/** Pause automatic motion when the user takes control. */
export function installUserInterruptions() {
  const interrupt = () => {
    if (anim != null && autoStore.get().running) stopMotion();
  };
  window.addEventListener('wheel', interrupt, { passive: true });
  window.addEventListener('touchstart', interrupt, { passive: true });
  window.addEventListener('keydown', (e) => {
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(e.key)) interrupt();
  });
}
