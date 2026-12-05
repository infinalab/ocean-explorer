import type { Creature, ZoneId } from '../schema';
import { SUNLIGHT } from './sunlight';
import { TWILIGHT } from './twilight';
import { MIDNIGHT } from './midnight';
import { ABYSSAL } from './abyssal';
import { HADAL } from './hadal';
import { EXTRAS } from './extras';
import { zoneAt } from '../zones';

export const CREATURES: Creature[] = [...SUNLIGHT, ...TWILIGHT, ...MIDNIGHT, ...ABYSSAL, ...HADAL, ...EXTRAS].sort(
  (a, b) => a.displayDepth - b.displayDepth,
);

export const CREATURE_BY_ID: Record<string, Creature> = Object.fromEntries(CREATURES.map((c) => [c.id, c]));

export const creatureZone = (c: Creature): ZoneId => zoneAt(c.displayDepth).id;
