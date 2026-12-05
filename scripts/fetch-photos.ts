/**
 * Fetches one freely licensed photo per creature from Wikipedia/Wikimedia Commons.
 *
 *   npx vite-node scripts/fetch-photos.ts [--only id1,id2] [--force]
 *
 * - Uses the species article's lead image, falling back to a Commons file search.
 * - Accepts only public domain, CC0, CC BY and CC BY-SA (no NC/ND, no fair use).
 * - Writes public/photos/<id>.jpg (640px wide) and src/data/photos.json (credits).
 * - scripts/photo-overrides.json maps id -> "File:Name.jpg" (force a file) or null (no photo).
 * Every downloaded photo should be reviewed by a human before release.
 */
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { CREATURES } from '../src/data/creatures';

const UA = 'OceanExplorerPhotoFetcher/1.0 (offline educational static site)';
const OUT_DIR = 'public/photos';
const META = 'src/data/photos.json';
const OVERRIDES: Record<string, string | null> = existsSync('scripts/photo-overrides.json') ? JSON.parse(readFileSync('scripts/photo-overrides.json', 'utf8')) : {};

export interface PhotoCredit {
  file: string; // served path relative to site root, e.g. photos/clownfish.jpg
  title: string; // Commons/Wikipedia file title
  author: string;
  license: string;
  licenseUrl?: string;
  source: string; // file description page
}

const args = process.argv.slice(2);
const only = args.includes('--only') ? new Set(args[args.indexOf('--only') + 1].split(',')) : null;
const force = args.includes('--force');

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Polite fetch: honours 429 Retry-After and backs off. */
async function politeFetch(url: string): Promise<Response> {
  for (let attempt = 0; attempt < 5; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (res.ok) return res;
    if (res.status === 429 || res.status >= 500) {
      const wait = Number(res.headers.get('retry-after')) || 10 * (attempt + 1);
      console.log(`   (${res.status}, waiting ${wait}s)`);
      await sleep(wait * 1000);
      continue;
    }
    throw new Error(`HTTP ${res.status} ${url}`);
  }
  throw new Error('gave up: ' + url);
}
async function api(host: string, params: Record<string, string>) {
  const url = `https://${host}/w/api.php?` + new URLSearchParams({ format: 'json', formatversion: '2', maxlag: '5', ...params });
  const j = await (await politeFetch(url)).json();
  await sleep(1500);
  return j;
}
const chunks = <T,>(xs: T[], n: number) => Array.from({ length: Math.ceil(xs.length / n) }, (_, i) => xs.slice(i * n, i * n + n));

const OK_LICENSE = /^(public domain|pd|cc0|cc by(-sa)? [\d.]+)/i;
const BAD_LICENSE = /\b(nc|nd)\b|fair use|non-free/i;
const strip = (html = '') => html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();

interface Info { title: string; thumb: string; source: string; license: string; licenseUrl?: string; author: string }

/** Batch: article title -> lead image file title (follows redirects). */
async function leadImages(titles: string[]): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  for (const batch of chunks([...new Set(titles)], 50)) {
    const j = await api('en.wikipedia.org', { action: 'query', titles: batch.join('|'), prop: 'pageimages', piprop: 'name', redirects: '1' });
    const back = new Map<string, string>();
    for (const n of j.query?.normalized ?? []) back.set(n.to, n.from);
    for (const r of j.query?.redirects ?? []) back.set(r.to, back.get(r.from) ?? r.from);
    for (const pg of j.query?.pages ?? []) if (pg.pageimage) out.set(back.get(pg.title) ?? pg.title, 'File:' + pg.pageimage);
  }
  return out;
}

/** Batch: file title -> usable info (JPEG + acceptable licence) or absent. */
async function fileInfos(files: string[]): Promise<Map<string, Info>> {
  const out = new Map<string, Info>();
  for (const batch of chunks([...new Set(files)], 50)) {
    const j = await api('en.wikipedia.org', { action: 'query', titles: batch.join('|'), prop: 'imageinfo', iiprop: 'url|extmetadata|mime', iiurlwidth: '640' });
    const back = new Map<string, string>();
    for (const n of j.query?.normalized ?? []) back.set(n.to, n.from);
    for (const pg of j.query?.pages ?? []) {
      const ii = pg.imageinfo?.[0];
      if (!ii || ii.mime !== 'image/jpeg') continue;
      const m = ii.extmetadata ?? {};
      const license = strip(m.LicenseShortName?.value);
      if (!OK_LICENSE.test(license) || BAD_LICENSE.test(license) || m.NonFree?.value === 'true') continue;
      out.set(back.get(pg.title) ?? pg.title, { title: pg.title, thumb: ii.thumburl, source: ii.descriptionurl, license, licenseUrl: strip(m.LicenseUrl?.value) || undefined, author: strip(m.Artist?.value) || strip(m.Credit?.value) || 'Unknown' });
    }
  }
  return out;
}

async function commonsSearch(q: string): Promise<string[]> {
  const j = await api('commons.wikimedia.org', { action: 'query', list: 'search', srnamespace: '6', srsearch: q, srlimit: '8' });
  return (j.query?.search ?? []).map((s: { title: string }) => s.title).filter((t: string) => /\.jpe?g$/i.test(t));
}

function cleanSci(s: string) {
  return s.replace(/\(.*?\)/g, '').replace(/\b(spp?|sp)\.?$/i, '').replace(/\s+/g, ' ').trim();
}

async function main() {
  mkdirSync(OUT_DIR, { recursive: true });
  const meta: Record<string, PhotoCredit> = existsSync(META) ? JSON.parse(readFileSync(META, 'utf8')) : {};
  const todo = CREATURES.filter((c) => (only ? only.has(c.id) : force || !(meta[c.id] && existsSync(`public/${meta[c.id].file}`))));
  console.log(`${todo.length} creatures to resolve`);

  // 1) candidate files: overrides, lead image by scientific name, then by English name
  const chosen = new Map<string, Info | null>();
  const forced = todo.filter((c) => c.id in OVERRIDES);
  const rest = todo.filter((c) => !(c.id in OVERRIDES));
  const forcedInfo = await fileInfos(forced.map((c) => OVERRIDES[c.id]).filter(Boolean) as string[]);
  for (const c of forced) chosen.set(c.id, OVERRIDES[c.id] ? forcedInfo.get(OVERRIDES[c.id]!) ?? null : null);

  const bySci = await leadImages(rest.map((c) => cleanSci(c.scientific)));
  const byEn = await leadImages(rest.map((c) => c.name.en));
  const cand = new Map(rest.map((c) => [c.id, [bySci.get(cleanSci(c.scientific)), byEn.get(c.name.en)].filter(Boolean) as string[]]));
  const infos = await fileInfos([...cand.values()].flat());
  for (const c of rest) {
    const hit = cand.get(c.id)!.map((f) => infos.get(f)).find(Boolean);
    if (hit) chosen.set(c.id, hit);
  }

  // 2) slow Commons search fallback for the remainder
  for (const c of rest.filter((c) => !chosen.has(c.id))) {
    const files = await commonsSearch(cleanSci(c.scientific));
    const fi = files.length ? await fileInfos(files) : new Map<string, Info>();
    chosen.set(c.id, files.map((f) => fi.get(f)).find(Boolean) ?? null);
  }

  // 3) download thumbnails
  for (const c of todo) {
    const info = chosen.get(c.id);
    if (!info) {
      delete meta[c.id];
      if (existsSync(`${OUT_DIR}/${c.id}.jpg`)) unlinkSync(`${OUT_DIR}/${c.id}.jpg`);
      console.log(`-  ${c.id}: no suitable photo`);
      continue;
    }
    try {
      const res = await politeFetch(info.thumb);
      writeFileSync(`${OUT_DIR}/${c.id}.jpg`, Buffer.from(await res.arrayBuffer()));
      meta[c.id] = { file: `photos/${c.id}.jpg`, title: info.title, author: info.author.slice(0, 160), license: info.license, licenseUrl: info.licenseUrl, source: info.source };
      console.log(`ok ${c.id}: ${info.title} (${info.license})`);
    } catch (e) {
      console.log(`!! ${c.id}: ${(e as Error).message}`);
    }
    await sleep(1200);
  }
  const sorted = Object.fromEntries(Object.entries(meta).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(META, JSON.stringify(sorted, null, 2) + '\n');
  console.log(`\n${Object.keys(sorted).length} photos with credits -> ${META}`);
}

main();
