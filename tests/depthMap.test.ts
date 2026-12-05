import { describe, expect, it } from 'vitest';
import { depthToVh, vhToDepth, WORLD_VH } from '../src/lib/depthMap';
import { MAX_DEPTH } from '../src/data/zones';
import { pressureAtm, temperatureC, sunlightFraction } from '../src/lib/physics';
import { migrate, DEFAULT_SETTINGS } from '../src/lib/storage';
import { fmtDepth, fmtLength } from '../src/lib/units';

describe('depth mapping', () => {
  it('is anchored at surface and Challenger Deep', () => {
    expect(depthToVh(0)).toBe(0);
    expect(depthToVh(MAX_DEPTH)).toBeCloseTo(WORLD_VH);
    expect(vhToDepth(WORLD_VH)).toBeCloseTo(MAX_DEPTH);
  });
  it('is monotonic and invertible', () => {
    let prev = -1;
    for (let d = 0; d <= MAX_DEPTH; d += 37) {
      const v = depthToVh(d);
      expect(v).toBeGreaterThan(prev);
      prev = v;
      expect(vhToDepth(v)).toBeCloseTo(d, 6);
    }
  });
  it('clamps out-of-range values', () => {
    expect(depthToVh(-50)).toBe(0);
    expect(vhToDepth(WORLD_VH + 10)).toBe(MAX_DEPTH);
  });
});

describe('physics', () => {
  it('pressure increases ~1 atm per 10 m', () => {
    expect(pressureAtm(0)).toBe(1);
    expect(pressureAtm(100)).toBe(11);
    expect(pressureAtm(10935)).toBeGreaterThan(1000);
  });
  it('about 1% light remains near 200 m', () => {
    expect(sunlightFraction(200)).toBeGreaterThan(0.005);
    expect(sunlightFraction(200)).toBeLessThan(0.02);
    expect(sunlightFraction(1000)).toBeLessThan(1e-6);
  });
  it('temperature is cold in the deep', () => {
    expect(temperatureC(0)).toBeGreaterThan(temperatureC(1000));
    expect(temperatureC(4000)).toBeLessThan(3);
  });
});

describe('storage migration', () => {
  it('falls back to defaults on garbage', () => {
    expect(migrate('nope').settings).toEqual(DEFAULT_SETTINGS);
    expect(migrate({ version: 99 }).settings.lang).toBe('bi');
  });
  it('merges new fields into old data', () => {
    const m = migrate({ version: 1, settings: { lang: 'en' }, progress: { discovered: { a: { depth: 1, at: 1 } } } });
    expect(m.settings.lang).toBe('en');
    expect(m.settings.units).toBe('m');
    expect(m.progress.discovered.a.depth).toBe(1);
    expect(m.progress.favorites).toEqual([]);
  });
});

describe('units', () => {
  it('formats depth and length', () => {
    expect(fmtDepth(1000, 'm')).toBe('1,000 m');
    expect(fmtDepth(1000, 'ft')).toBe('3,281 ft');
    expect(fmtLength(0.05, 'm')).toBe('5 cm');
    expect(fmtLength(25, 'm')).toBe('25 m');
  });
});
