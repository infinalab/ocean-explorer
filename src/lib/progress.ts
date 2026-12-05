/** Discovery / favorites / achievements actions. */
import { progressStore } from './storage';
import { ACHIEVEMENTS } from '../data/achievements';
import { pushToast } from './ui';
import { sfx } from './audio';
import { CREATURE_BY_ID } from '../data/creatures';

function checkAchievements() {
  const p = progressStore.get();
  const newly = ACHIEVEMENTS.filter((a) => !p.achievements[a.id] && a.test(p));
  if (!newly.length) return;
  const now = Date.now();
  progressStore.set((s) => ({ ...s, achievements: { ...s.achievements, ...Object.fromEntries(newly.map((a) => [a.id, now])) } }));
  newly.forEach((a, i) =>
    setTimeout(() => {
      sfx('achievement');
      pushToast({ kind: 'achievement', title: a.title, sub: a.desc }, 5200);
    }, i * 1400),
  );
}

export function discover(id: string, depth: number, photo = false): boolean {
  if (!CREATURE_BY_ID[id]) return false;
  const p = progressStore.get();
  const existing = p.discovered[id];
  if (existing && (existing.photo || !photo)) return false;
  progressStore.set((s) => ({
    ...s,
    discovered: { ...s.discovered, [id]: { depth: existing?.depth ?? Math.round(depth), at: existing?.at ?? Date.now(), photo: photo || existing?.photo } },
  }));
  checkAchievements();
  return !existing;
}

export function toggleFavorite(id: string) {
  progressStore.set((s) => ({
    ...s,
    favorites: s.favorites.includes(id) ? s.favorites.filter((f) => f !== id) : [...s.favorites, id],
  }));
}

export function recordDepth(depth: number) {
  const p = progressStore.get();
  if (depth > p.maxDepth + 5) {
    progressStore.set((s) => ({ ...s, maxDepth: Math.round(depth) }));
    checkAchievements();
  }
}

export function recordBottom() {
  progressStore.set((s) => ({ ...s, reachedBottom: s.reachedBottom + 1 }));
  checkAchievements();
}

export function recordGameWin() {
  progressStore.set((s) => ({ ...s, gamesWon: s.gamesWon + 1 }));
  checkAchievements();
}

export function recordDive() {
  progressStore.set((s) => ({ ...s, dives: s.dives + 1 }));
}
