/**
 * Core data types for Ocean Explorer.
 * All creature/zone/discovery content is data-driven: add an entry here and
 * every mode (descent, encyclopedia, collection, games) picks it up.
 */

/** A bilingual string. zh = Simplified Chinese, en = English. */
export interface Bi {
  zh: string;
  en: string;
}

export type ZoneId = 'sunlight' | 'twilight' | 'midnight' | 'abyssal' | 'hadal';

export type Category =
  | 'mammal'
  | 'fish'
  | 'shark-ray'
  | 'cephalopod'
  | 'jelly'
  | 'crustacean'
  | 'reptile'
  | 'mollusc'
  | 'other';

export type BehaviorId =
  | 'puffer-inflate'
  | 'octopus-color'
  | 'comb-rainbow'
  | 'angler-lure'
  | 'squid-ink'
  | 'whale-breathe'
  | 'seahorse-swim'
  | 'jelly-pulse'
  | 'shark-teeth'
  | 'glow-flash'
  | 'curl-up'
  | 'spin';

/** Illustrative synthesized sounds (Web Audio). Always labelled as illustrative. */
export type SoundId =
  | 'whale-song'
  | 'humpback-song'
  | 'dolphin-click'
  | 'orca-call'
  | 'seal-bark'
  | 'otter-squeak'
  | 'shrimp-snap'
  | 'fish-grunt'
  | 'sperm-click';

/* ------------------------------------------------------------------ */
/* Illustration specification (rendered by src/creatures/art)          */
/* ------------------------------------------------------------------ */

export interface Palette {
  body: string; // main color (hex)
  belly?: string; // underside / countershading
  accent?: string; // stripes, spots, crests
  fin?: string; // fins / arms
  glow?: string; // bioluminescence color (deep species)
}

interface ArtBase {
  palette: Palette;
  /** Overall body glows / has photophores. */
  glow?: boolean;
  /** Semi-transparent body (glass squid, jellies, sea angels). */
  translucent?: boolean;
}

export interface FishArt extends ArtBase {
  plan: 'fish';
  /** length/height ratio of the body: 1.6 (round, e.g. sunfish) .. 6 (slender) */
  elongation: number;
  tail: 'fork' | 'round' | 'lunate' | 'square' | 'none' | 'tapered';
  dorsal: 'normal' | 'tall' | 'spiny' | 'long' | 'sail' | 'none';
  pattern?: 'stripes' | 'bands' | 'spots' | 'none';
  mouth?: 'small' | 'normal' | 'big' | 'fangs' | 'beak' | 'down';
  eye?: 'small' | 'normal' | 'big' | 'tube';
  photophores?: boolean;
  barbel?: boolean;
  /** Special silhouettes */
  variant?:
    | 'sunfish'
    | 'puffer'
    | 'clown'
    | 'tang'
    | 'parrot'
    | 'barreleye'
    | 'hatchet'
    | 'blob'
    | 'snailfish'
    | 'tripod'
    | 'flying'
    | 'swordfish'
    | 'tuna'
    | 'lionfish'
    | 'grenadier'
    | 'coelacanth'
    | 'butterfly';
}

export interface SharkArt extends ArtBase {
  plan: 'shark';
  variant: 'generic' | 'great-white' | 'whale-shark' | 'hammerhead' | 'goblin' | 'greenland' | 'tiger' | 'frilled' | 'lantern' | 'megamouth' | 'cookiecutter' | 'sixgill' | 'reef';
}

export interface RayArt extends ArtBase {
  plan: 'ray';
  variant: 'manta' | 'stingray' | 'eagle' | 'skate';
}

export interface EelArt extends ArtBase {
  plan: 'eel';
  variant: 'oarfish' | 'moray' | 'gulper' | 'garden' | 'dragonfish' | 'wolf';
}

export interface CetaceanArt extends ArtBase {
  plan: 'cetacean';
  variant: 'blue' | 'humpback' | 'dolphin' | 'orca' | 'sperm' | 'beaked' | 'beluga' | 'narwhal' | 'gray';
}

export interface PinnipedArt extends ArtBase {
  plan: 'pinniped';
  variant: 'seal' | 'otter' | 'sea-lion' | 'elephant-seal' | 'dugong' | 'penguin';
}

export interface TurtleArt extends ArtBase {
  plan: 'turtle';
  variant: 'green' | 'leatherback' | 'hawksbill' | 'loggerhead';
}

export interface SquidArt extends ArtBase {
  plan: 'squid';
  variant: 'common' | 'giant' | 'colossal' | 'glass' | 'humboldt' | 'cuttlefish' | 'firefly' | 'bigfin' | 'cockeyed';
}

export interface OctopusArt extends ArtBase {
  plan: 'octopus';
  variant: 'common' | 'giant-pacific' | 'dumbo' | 'vampire' | 'blue-ringed' | 'mimic' | 'glass' | 'blanket';
}

export interface JellyArt extends ArtBase {
  plan: 'jelly';
  variant: 'moon' | 'nettle' | 'lion' | 'box' | 'atolla' | 'helmet' | 'crown' | 'man-o-war' | 'big-red' | 'immortal' | 'flower';
}

export interface CombJellyArt extends ArtBase {
  plan: 'comb';
  variant: 'oval' | 'lobed' | 'belt';
}

export interface SiphonophoreArt extends ArtBase {
  plan: 'siphonophore';
}

export interface CrabArt extends ArtBase {
  plan: 'crab';
  variant: 'crab' | 'spider' | 'yeti' | 'king' | 'lobster' | 'hermit' | 'squat';
}

export interface ShrimpArt extends ArtBase {
  plan: 'shrimp';
  variant: 'isopod' | 'shrimp' | 'krill' | 'amphipod' | 'copepod' | 'mantis' | 'pistol' | 'red-shrimp' | 'vent-shrimp';
}

export interface SeahorseArt extends ArtBase {
  plan: 'seahorse';
  variant: 'seahorse' | 'leafy' | 'weedy' | 'pipefish';
}

export interface AnglerArt extends ArtBase {
  plan: 'angler';
  variant: 'humpback' | 'football' | 'triplewart' | 'frogfish' | 'monkfish';
}

export interface ShellArt extends ArtBase {
  plan: 'shell';
  variant: 'nautilus' | 'snail' | 'scaly-foot' | 'clam' | 'sea-angel' | 'nudibranch' | 'sea-butterfly' | 'conch' | 'giant-clam';
}

export interface OtherArt extends ArtBase {
  plan: 'other';
  variant:
    | 'starfish'
    | 'urchin'
    | 'sea-cucumber'
    | 'sea-pig'
    | 'coral'
    | 'tube-worm'
    | 'sea-pen'
    | 'sponge'
    | 'brittle-star'
    | 'sea-lily'
    | 'anemone'
    | 'xenophyophore'
    | 'plankton'
    | 'acorn-worm'
    | 'bristle-worm'
    | 'kelp'
    | 'tunicate'
    | 'diatom';
}

export type ArtSpec =
  | FishArt
  | SharkArt
  | RayArt
  | EelArt
  | CetaceanArt
  | PinnipedArt
  | TurtleArt
  | SquidArt
  | OctopusArt
  | JellyArt
  | CombJellyArt
  | SiphonophoreArt
  | CrabArt
  | ShrimpArt
  | SeahorseArt
  | AnglerArt
  | ShellArt
  | OtherArt;

export type BodyPlan = ArtSpec['plan'];

/* ------------------------------------------------------------------ */
/* Creature                                                            */
/* ------------------------------------------------------------------ */

export interface DepthInfo {
  /** Typical / normal habitat depth range in metres. */
  typical: [number, number];
  /** Broader reliably observed range in metres (optional). */
  observed?: [number, number];
  /** Exceptional, documented record (optional). */
  record?: { m: number; note: Bi };
}

export interface SizeInfo {
  /** Typical adult length in metres (single value or range). For jellies: bell diameter unless noted. */
  lengthM: number | [number, number];
  /** Short qualifier: e.g. "bell diameter", "including tentacles", "shell width". */
  note?: Bi;
  /** Maximum reliably recorded length in metres (optional). */
  maxM?: number;
}

export interface Creature {
  id: string; // kebab-case, unique
  category: Category;
  name: Bi;
  scientific: string; // italicized in UI; genus or "Family (several species)" allowed
  depth: DepthInfo;
  /** Depth (m) where the creature appears in the descent. Must be within depth.typical. */
  displayDepth: number;
  size: SizeInfo;
  diet: Bi;
  distribution: Bi;
  adaptations: Bi[]; // 1-3 items
  /** First-person, one short sentence for a 4-year-old. */
  kidLine: Bi;
  /** 1-3 fascinating, verifiable facts. */
  facts: Bi[];
  art: ArtSpec;
  behavior?: BehaviorId;
  sound?: SoundId;
  /** Food choices for the "Feed the animals" game; first = correct natural food. */
  foods?: FoodId[];
  /** Ids into src/data/sources.ts */
  sources: string[];
  /** Specific reference pages (optional). */
  links?: { title: string; url: string }[];
  /** Explicit uncertainty note where data is limited. */
  uncertain?: Bi;
  /** Mark well-known animals: they appear more often in games/tours. */
  star?: boolean;
}

export type FoodId =
  | 'krill'
  | 'plankton'
  | 'fish'
  | 'squid'
  | 'seagrass'
  | 'jellyfish'
  | 'shellfish'
  | 'marine-snow'
  | 'seals'
  | 'algae'
  | 'carrion'
  | 'bacteria'
  | 'shrimp'
  | 'worms'
  | 'sea-urchins'
  | 'coral';
