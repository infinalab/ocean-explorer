# Ocean Explorer | 深海探险家

> How deep can you go? | 你能潜到多深？

An original, bilingual (中文 / English), child-first interactive descent from the sea surface to Challenger Deep (~10,935 m). Built for a 4-year-old explorer and their grown-ups: big tap targets, spoken names, no timers, and no scary imagery.

It is a fully static site. There is no backend, no API keys, no tracking and no external requests at runtime. Swimming creatures are hand-built SVG, the creature panel and encyclopedia show freely licensed real photos where a good one exists, and all sounds are synthesized in the browser.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ on http://localhost:4173
```

Requires Node 18+ (developed on Node 20).

## Tests

```bash
npm test                         # Vitest: data validation, depth mapping, physics, storage migration, units
npx playwright install chromium  # once (add `webkit` to also test Safari/iOS engine)
npm run e2e                      # Playwright: desktop 1440x900, iPad 1024x1366, iPhone 390x844 (+ WebKit if installed)
```

E2E screenshots are written to `e2e/screenshots/` (git-ignored).

## Deploy

**GitHub Pages (configured):** `.github/workflows/deploy.yml` tests, builds and deploys on every push to `main`. One-time setup: repository **Settings → Pages → Source: GitHub Actions**.

`dist/` is plain static files with relative asset paths (`base: './'`), so it works from any sub-path:

- **GitHub Pages**: push `dist/` to a `gh-pages` branch, or use an Actions workflow that runs `npm ci && npm run build` and uploads `dist/`.
- **Netlify / Vercel / Cloudflare Pages**: use build command `npm run build` and output directory `dist`.
- **Any web server or S3 bucket**: copy `dist/` as is.

## Features

| Area | What's there |
|---|---|
| Descent | 5 zones (sunlight, twilight, midnight, abyssal, hadal) with a nonlinear scroll-to-depth mapping, light rays, particles (bubbles, plankton, marine snow, bioluminescent sparks), terrain and set pieces (reef, kelp, cold-water corals, seamount, vents, whale fall, Titanic, nodules, trench walls) |
| Creatures | 121 species with structured data and sources, custom SVG art, swimming animations, special behaviours (puffer inflate, octopus colour change, comb-jelly rainbow, angler lure, squid ink, whale breath, seahorse swim, jelly pulse, shark teeth comparison) |
| Panel | Chinese and English names, pronunciation (Web Speech API), a child-friendly line read aloud, quick facts, and a "Learn more" section with typical, observed and record depth, distribution, adaptations, uncertainty notes and sources |
| Submarine | Colour picker, headlights and flashlight, sonar (reveals silhouettes), camera (photo collection), auto descent, pause, surface, jump-to-depth, and instruments (depth, zone, pressure, illustrative temperature, sunlight %, species found) |
| Scale | Landmarks at their true depth (bus, Statue of Liberty, Eiffel Tower, Burj Khalifa, Titanic, Everest, record dives), a true-relative-scale Size Compare tool, and a m/ft toggle |
| Collection | "My Ocean Collection" with silhouettes, filters, favourites, progress, achievements; stored in localStorage |
| Games | Find the Animal, Who Is Bigger, Who Lives Deeper, Ocean Sounds, Hide and Seek (flashlight), Feed the Animal, Mystery Creature. No timers, unlimited retries, spoken prompts |
| Science | Disappearing colours, Pressure (Boyle's law balloon), Glow lab, Hydrothermal vents, Whale-fall timeline, Everest vs trench (to scale), Size compare. Each is labelled *real data* or *simplified simulation* |
| Modes | Free exploration, Guided dive (short ~3 min / long ~10 min narrated tours), Encyclopedia (search by Chinese, English or scientific name) |
| Ending | Challenger Deep summary, Everest comparison, human exploration timeline, personal stats, downloadable PNG certificate, closing message |
| Accessibility | No autoplay (sound off until the user turns it on), master, narration and ambient toggles plus volume, reduced motion (follows the OS setting), keyboard (Esc closes, Tab and Enter on creatures), 44 px+ touch targets |

## Project layout

```
src/
  data/            # schema, zones, creatures/*.ts (one file per zone), landmarks, discoveries, achievements, sources
  lib/             # depthMap, physics, units, i18n, speech, audio (Web Audio synth), storage, stores
  scene/           # camera (scroll -> depth), World, layout, CreatureSprite, Features (terrain), particles
  creatures/art/   # parameterized SVG renderers by body plan
  ui/              # HUD, submarine, panel, sheets, collection, encyclopedia, ending
  games/  experiences/  guided/
tests/             # Vitest unit and data tests
e2e/               # Playwright specs
```

## Extending

### Add a creature
1. Add an entry to the zone file in `src/data/creatures/` (see `Creature` in `src/data/schema.ts`).
   - `displayDepth` must lie within `depth.typical`. Keep it at least ~3 m from neighbours so sprites don't stack.
   - `art` picks a body plan (`fish`, `shark`, `jelly`, `squid`, and so on) plus colours and variant options. No image files are needed.
   - `sources` must reference ids in `src/data/sources.ts`. Add a source there if needed.
   - Put anything doubtful in `uncertain`.
2. Run `npm test`. The data tests check ids, depth consistency, sources and bilingual text.

### Add a game
Write a component in `src/games/games.tsx` using `useRound`, `Prompt` and `Celebrate` from `shared.tsx`, then register it in `GAMES` in `src/games/GameHub.tsx`. Mark answer buttons with `data-testid="answer-right"` / `"answer-wrong"` so the e2e suite covers them automatically (add the id to `e2e/games.spec.ts`).

### Add or retune a zone
- Zone ranges and text live in `src/data/zones.ts`.
- Scroll pacing per depth band is the `SEGMENTS` table in `src/lib/depthMap.ts`.
- Water colour and darkness live in `src/scene/camera.ts`.
- Terrain lives in `src/scene/Features.tsx`.

### Add a guided-tour stop
Edit `src/guided/tours.ts`. A test checks that every referenced creature or discovery exists and that stops go downward.

## Real photos

`npx vite-node scripts/fetch-photos.ts` fetches one freely licensed photo per creature (Wikipedia lead image, falling back to a Commons search). It accepts only public domain, CC0, CC BY and CC BY-SA, and writes `public/photos/<id>.jpg` plus credits to `src/data/photos.json`.
- `scripts/photo-overrides.json` forces a specific file (`"File:Name.jpg"`) or excludes a species (`null`).
- **Review every new photo by hand** (wrong species, drawings, dead specimens).
- Downscale afterwards. On macOS: `for f in public/photos/*.jpg; do sips -Z 480 -s formatOptions 70 "$f" --out "$f"; done`.
- Regenerate `PHOTO_CREDITS.md`.
- A unit test checks that every photo has an allowed licence, an author and an existing file.

## Pilot photo in the submarine

The submarine window shows `public/explorer.jpg` if that file exists. It is **git-ignored**, so it is never committed or deployed by the workflow. Anyone can also choose a photo in **Settings → Pilot photo**. That photo is resized to 256 px and kept only in the browser's localStorage on that device.

## Privacy

Only settings and collection progress are stored, in `localStorage` (`ocean-explorer:v1`). The optional explorer name for the certificate never leaves the device.

See [ATTRIBUTION.md](ATTRIBUTION.md) for sources and credits.
