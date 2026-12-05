/**
 * Versioned localStorage persistence. Nothing personal is stored except an
 * optional explorer name typed by the family (kept on this device only).
 */
import { createStore } from './store';
import type { Units } from './units';

export type LangMode = 'bi' | 'zh' | 'en';

export interface Settings {
  lang: LangMode;
  sound: boolean; // master
  ambient: boolean;
  narration: boolean; // auto narration (zone intros, first discoveries)
  volume: number; // 0..1
  reducedMotion: boolean;
  units: Units;
  subColor: string;
  headlights: boolean;
  flashlight: boolean; // flashlight mode in dark zones
  showPilot: boolean; // show the explorer's face in the submarine window
  pilotPhoto: string | null; // optional uploaded photo (small JPEG data URL), stays on this device
}

export interface Discovery {
  depth: number; // depth where discovered (m)
  at: number; // epoch ms
  photo?: boolean;
}

export interface Progress {
  discovered: Record<string, Discovery>;
  favorites: string[];
  achievements: Record<string, number>; // id -> epoch ms
  maxDepth: number;
  explorerName: string;
  dives: number;
  gamesWon: number;
  reachedBottom: number;
}

const KEY = 'ocean-explorer:v1';

interface Persisted {
  version: 1;
  settings: Settings;
  progress: Progress;
}

const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export const DEFAULT_SETTINGS: Settings = {
  lang: 'bi',
  sound: false,
  ambient: true,
  narration: false,
  volume: 0.6,
  reducedMotion: !!prefersReducedMotion,
  units: 'm',
  subColor: '#ffc23d',
  headlights: true,
  flashlight: false,
  showPilot: true,
  pilotPhoto: null,
};

export const DEFAULT_PROGRESS: Progress = {
  discovered: {},
  favorites: [],
  achievements: {},
  maxDepth: 0,
  explorerName: '',
  dives: 0,
  gamesWon: 0,
  reachedBottom: 0,
};

/** Merge stored data with defaults so newly added fields get sane values (schema evolution). */
export function migrate(raw: unknown): Persisted {
  const base: Persisted = { version: 1, settings: { ...DEFAULT_SETTINGS }, progress: { ...DEFAULT_PROGRESS } };
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<Persisted>;
  if (r.version !== 1) return base; // future: transform older versions here
  return {
    version: 1,
    settings: { ...base.settings, ...(r.settings ?? {}) },
    progress: {
      ...base.progress,
      ...(r.progress ?? {}),
      discovered: { ...(r.progress?.discovered ?? {}) },
      favorites: Array.isArray(r.progress?.favorites) ? r.progress!.favorites : [],
      achievements: { ...(r.progress?.achievements ?? {}) },
    },
  };
}

function load(): Persisted {
  try {
    return migrate(JSON.parse(localStorage.getItem(KEY) ?? 'null'));
  } catch {
    return migrate(null);
  }
}

const initial = typeof localStorage !== 'undefined' ? load() : migrate(null);

let saveTimer: ReturnType<typeof setTimeout> | undefined;
let dirty = false;
function flush() {
  clearTimeout(saveTimer);
  if (!dirty) return;
  dirty = false;
  try {
    const data: Persisted = { version: 1, settings: settingsStore.get(), progress: progressStore.get() };
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* storage full or disabled: keep working in memory */
  }
}
function save() {
  dirty = true;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 150);
}
// Never lose the last change when the page is closed or reloaded mid-debounce.
if (typeof window !== 'undefined') {
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', () => document.visibilityState === 'hidden' && flush());
}

export const settingsStore = createStore<Settings>(initial.settings, save);
export const progressStore = createStore<Progress>(initial.progress, save);

export const updateSettings = (patch: Partial<Settings>) => settingsStore.set((s) => ({ ...s, ...patch }));

export function resetProgress() {
  progressStore.set({ ...DEFAULT_PROGRESS, discovered: {}, favorites: [], achievements: {} });
}
