import { describe, expect, it } from 'vitest';
import { CREATURES } from '../src/data/creatures';
import { ZONES, zoneAt, MAX_DEPTH } from '../src/data/zones';
import { SOURCE_BY_ID } from '../src/data/sources';

describe('creature dataset', () => {
  it('has at least 100 creatures', () => {
    expect(CREATURES.length).toBeGreaterThanOrEqual(100);
  });

  it('ids are unique kebab-case', () => {
    const ids = CREATURES.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it('scientific names are unique', () => {
    const names = CREATURES.map((c) => c.scientific.toLowerCase());
    const dupes = names.filter((n, i) => names.indexOf(n) !== i);
    expect(dupes).toEqual([]);
  });

  it('every zone is represented', () => {
    for (const z of ZONES) expect(CREATURES.some((c) => zoneAt(c.displayDepth).id === z.id)).toBe(true);
  });

  it.each(CREATURES.map((c) => [c.id, c] as const))('%s is consistent', (_id, c) => {
    const [lo, hi] = c.depth.typical;
    expect(lo).toBeLessThanOrEqual(hi);
    expect(c.displayDepth).toBeGreaterThanOrEqual(lo);
    expect(c.displayDepth).toBeLessThanOrEqual(hi);
    expect(c.displayDepth).toBeLessThanOrEqual(MAX_DEPTH);
    if (c.depth.observed) {
      expect(c.depth.observed[0]).toBeLessThanOrEqual(lo);
      expect(c.depth.observed[1]).toBeGreaterThanOrEqual(hi);
    }
    expect(c.sources.length).toBeGreaterThan(0);
    for (const s of c.sources) expect(SOURCE_BY_ID[s], `unknown source ${s}`).toBeTruthy();
    for (const b of [c.name, c.kidLine, c.diet, c.distribution, ...c.facts, ...c.adaptations]) {
      expect(b.zh.trim().length).toBeGreaterThan(0);
      expect(b.en.trim().length).toBeGreaterThan(0);
    }
    expect(c.facts.length).toBeGreaterThan(0);
    if (c.foods) expect(new Set(c.foods).size).toBe(c.foods.length);
  });
});

import { TOURS } from '../src/guided/tours';
import { DISCOVERIES } from '../src/data/discoveries';
import { CREATURE_BY_ID } from '../src/data/creatures';

describe('tours and discoveries', () => {
  it('tour stops reference existing creatures/discoveries in increasing depth', () => {
    for (const t of TOURS) {
      let prev = -1;
      for (const s of t.stops) {
        if (s.creature) expect(CREATURE_BY_ID[s.creature], s.creature).toBeTruthy();
        if (s.discovery) expect(DISCOVERIES.some((d) => d.id === s.discovery), s.discovery).toBe(true);
        expect(s.depth).toBeGreaterThanOrEqual(prev);
        prev = s.depth;
      }
    }
  });
  it('every creature with foods has three distinct options', () => {
    for (const c of Object.values(CREATURE_BY_ID)) if (c.foods) expect(c.foods.length).toBeGreaterThanOrEqual(3);
  });
});

import { PHOTOS } from '../src/data/photos';

const PHOTO_FILES = new Set(Object.keys(import.meta.glob('../public/photos/*.jpg')));

describe('photos', () => {
  it('every photo belongs to a creature, exists on disk and has an allowed licence with credit', () => {
    for (const [id, p] of Object.entries(PHOTOS)) {
      expect(CREATURE_BY_ID[id], id).toBeTruthy();
      expect(PHOTO_FILES.has(`../public/${p.file}`), p.file).toBe(true);
      expect(p.license, id).toMatch(/^(public domain|pd|cc0|cc by(-sa)? [\d.]+)/i);
      expect(p.license, id).not.toMatch(/\b(nc|nd)\b/i);
      expect(p.author.length, id).toBeGreaterThan(0);
      expect(p.source, id).toMatch(/^https:\/\//);
    }
  });
});
