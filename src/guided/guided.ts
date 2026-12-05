import { createStore } from '../lib/store';
import { TOURS, type Tour } from './tours';
import { glideToDepth, stopMotion } from '../scene/camera';
import { speak, speakingStore, stopSpeech } from '../lib/speech';
import { settingsStore } from '../lib/storage';
import { biItems } from '../ui/Speak';
import { discover } from '../lib/progress';
import { CREATURE_BY_ID } from '../data/creatures';

export interface GuidedState {
  tour: Tour | null;
  index: number;
  phase: 'moving' | 'stopped';
  paused: boolean;
}

export const guidedStore = createStore<GuidedState>({ tour: null, index: 0, phase: 'moving', paused: false });

let timer: ReturnType<typeof setTimeout> | undefined;
let unsub: (() => void) | undefined;

function clear() {
  clearTimeout(timer);
  unsub?.();
  unsub = undefined;
}

function scheduleAdvance() {
  clear();
  const s = settingsStore.get();
  const wait = () => {
    timer = setTimeout(() => {
      if (!guidedStore.get().paused) nextStop();
    }, 2600);
  };
  if (s.sound && speakingStore.get()) {
    unsub = speakingStore.subscribe(() => {
      if (!speakingStore.get()) {
        unsub?.();
        unsub = undefined;
        wait();
      }
    });
  } else timer = setTimeout(() => !guidedStore.get().paused && nextStop(), s.sound ? 3500 : 6500);
}

function goTo(index: number) {
  const g = guidedStore.get();
  if (!g.tour) return;
  if (index >= g.tour.stops.length) return endTour();
  clear();
  stopSpeech();
  guidedStore.set({ ...g, index, phase: 'moving' });
  const stop = g.tour.stops[index];
  glideToDepth(stop.depth, {
    reduced: settingsStore.get().reducedMotion,
    maxMs: 7000,
    onDone: () => {
      const cur = guidedStore.get();
      if (!cur.tour || cur.index !== index) return;
      guidedStore.set({ ...cur, phase: 'stopped' });
      if (stop.creature && CREATURE_BY_ID[stop.creature]) discover(stop.creature, stop.depth);
      const s = settingsStore.get();
      if (s.sound) speak(biItems(stop.line, s.lang), 'guided');
      if (!cur.paused) scheduleAdvance();
    },
  });
}

export function startTour(id: Tour['id']) {
  const tour = TOURS.find((t) => t.id === id)!;
  guidedStore.set({ tour, index: 0, phase: 'moving', paused: false });
  goTo(0);
}
export const nextStop = () => goTo(guidedStore.get().index + 1);
export function togglePause() {
  const g = guidedStore.get();
  const paused = !g.paused;
  guidedStore.set({ ...g, paused });
  if (paused) {
    clear();
    stopMotion();
    stopSpeech();
  } else if (g.phase === 'stopped') scheduleAdvance();
  else goTo(g.index);
}
export function endTour() {
  clear();
  stopMotion();
  stopSpeech();
  guidedStore.set({ tour: null, index: 0, phase: 'moving', paused: false });
}
