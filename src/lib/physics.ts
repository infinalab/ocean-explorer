/**
 * Physical quantities shown on the instrument panel.
 * Pressure is physics (approximate); temperature and light are ILLUSTRATIVE
 * typical open-ocean profiles — real values vary by location and season.
 */

/** Absolute pressure in atmospheres: ~1 atm at surface + ~1 atm per 10 m of seawater. */
export const pressureAtm = (depth: number) => 1 + Math.max(0, depth) / 10;

/** Fraction (0..1) of surface sunlight remaining. Clear ocean: ~1% left at ~200 m. */
export const sunlightFraction = (depth: number) => Math.exp(-Math.max(0, depth) / 43);

const TEMP_PROFILE: ReadonlyArray<readonly [number, number]> = [
  [0, 20],
  [100, 18],
  [200, 13],
  [500, 7],
  [1000, 4.5],
  [2000, 3],
  [4000, 1.8],
  [6000, 1.5],
  [8000, 2],
  [10935, 2.5], // water warms slightly in trenches from compression
];

/** Illustrative typical temperature (°C). */
export function temperatureC(depth: number): number {
  const p = TEMP_PROFILE;
  if (depth <= p[0][0]) return p[0][1];
  for (let i = 1; i < p.length; i++) {
    if (depth <= p[i][0]) {
      const [d0, t0] = p[i - 1];
      const [d1, t1] = p[i];
      return t0 + ((depth - d0) / (d1 - d0)) * (t1 - t0);
    }
  }
  return p[p.length - 1][1];
}

/** Rough light-color penetration depths for the light lab (clear ocean, illustrative). */
export const COLOR_PENETRATION_M = {
  red: 15,
  orange: 30,
  yellow: 50,
  green: 110,
  blue: 200,
  violet: 100,
} as const;
