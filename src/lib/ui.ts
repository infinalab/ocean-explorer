/** Transient UI state shared across the app (not persisted). */
import { createStore } from './store';
import type { Bi } from '../data/schema';
import type { ExperienceId } from '../data/discoveries';

export type Sheet =
  | { kind: 'none' }
  | { kind: 'menu' }
  | { kind: 'encyclopedia' }
  | { kind: 'collection' }
  | { kind: 'games'; game?: string }
  | { kind: 'settings' }
  | { kind: 'sources' }
  | { kind: 'experience'; id: ExperienceId }
  | { kind: 'discovery'; id: string }
  | { kind: 'jump' }
  | { kind: 'guided' }
  | { kind: 'ending' };

export interface Toast {
  id: number;
  title: Bi;
  sub?: Bi;
  kind: 'achievement' | 'photo' | 'info' | 'discover';
  creatureIds?: string[];
}

export interface UIState {
  selected: string | null; // creature id in focus
  sheet: Sheet;
  sonarUntil: number;
  flashAt: number; // camera flash timestamp
  toasts: Toast[];
  pointer: { x: number; y: number } | null;
  zoneBanner: string | null;
}

export const uiStore = createStore<UIState>({
  selected: null,
  sheet: { kind: 'none' },
  sonarUntil: 0,
  flashAt: 0,
  toasts: [],
  pointer: null,
  zoneBanner: null,
});

export const openSheet = (sheet: Sheet) => uiStore.set((s) => ({ ...s, sheet }));
export const closeSheet = () => uiStore.set((s) => ({ ...s, sheet: { kind: 'none' } }));
export const selectCreature = (id: string | null) => uiStore.set((s) => ({ ...s, selected: id }));

let toastId = 0;
/* Toasts are queued and shown one at a time so they never pile up. */
const toastQueue: { t: Toast; ms: number }[] = [];
let toastShowing = false;
function showNextToast() {
  const next = toastQueue.shift();
  if (!next) {
    toastShowing = false;
    return;
  }
  toastShowing = true;
  uiStore.set((s) => ({ ...s, toasts: [next.t] }));
  setTimeout(() => {
    uiStore.set((s) => ({ ...s, toasts: s.toasts.filter((x) => x.id !== next.t.id) }));
    setTimeout(showNextToast, 250);
  }, next.ms);
}
export function pushToast(t: Omit<Toast, 'id'>, ms = 3600) {
  if (toastQueue.length >= 4) toastQueue.shift(); // drop the oldest if many arrive at once
  toastQueue.push({ t: { ...t, id: ++toastId }, ms });
  if (!toastShowing) showNextToast();
}
