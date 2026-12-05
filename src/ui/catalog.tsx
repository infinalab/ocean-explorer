import type { Category, Creature, ZoneId } from '../data/schema';
import { ZONES } from '../data/zones';
import { creatureZone } from '../data/creatures';
import { T } from '../lib/i18n';

export const CATEGORY_LABEL: Record<Category, { zh: string; en: string }> = {
  mammal: { zh: '哺乳动物', en: 'Mammals' },
  fish: { zh: '鱼类', en: 'Fish' },
  'shark-ray': { zh: '鲨鱼和鳐', en: 'Sharks & rays' },
  cephalopod: { zh: '章鱼和乌贼', en: 'Octopus & squid' },
  jelly: { zh: '水母', en: 'Jellies' },
  crustacean: { zh: '虾蟹', en: 'Crustaceans' },
  reptile: { zh: '海龟', en: 'Reptiles' },
  mollusc: { zh: '贝类和海蛞蝓', en: 'Shells & slugs' },
  other: { zh: '其他', en: 'Others' },
};

export interface Filters {
  q: string;
  zone: ZoneId | 'all';
  cat: Category | 'all';
}

export function matches(c: Creature, f: Filters): boolean {
  if (f.zone !== 'all' && creatureZone(c) !== f.zone) return false;
  if (f.cat !== 'all' && c.category !== f.cat) return false;
  const q = f.q.trim().toLowerCase();
  if (!q) return true;
  return c.name.en.toLowerCase().includes(q) || c.name.zh.includes(q) || c.scientific.toLowerCase().includes(q) || c.id.includes(q);
}

export function FilterBar({ f, set, extra }: { f: Filters; set: (f: Filters) => void; extra?: React.ReactNode }) {
  return (
    <div className="filters">
      <div className="chips" role="group" aria-label="Zone">
        <button type="button" className={`chip ${f.zone === 'all' ? 'on' : ''}`} onClick={() => set({ ...f, zone: 'all' })}>
          <T v={{ zh: '全部', en: 'All' }} inline />
        </button>
        {ZONES.map((z) => (
          <button key={z.id} type="button" className={`chip zone z-${z.id} ${f.zone === z.id ? 'on' : ''}`} onClick={() => set({ ...f, zone: z.id })} data-testid={`filter-${z.id}`}>
            <T v={z.name} inline />
          </button>
        ))}
      </div>
      <div className="chips" role="group" aria-label="Category">
        <button type="button" className={`chip small ${f.cat === 'all' ? 'on' : ''}`} onClick={() => set({ ...f, cat: 'all' })}>
          <T v={{ zh: '所有种类', en: 'All kinds' }} inline />
        </button>
        {(Object.keys(CATEGORY_LABEL) as Category[]).map((k) => (
          <button key={k} type="button" className={`chip small ${f.cat === k ? 'on' : ''}`} onClick={() => set({ ...f, cat: k })}>
            <T v={CATEGORY_LABEL[k]} inline />
          </button>
        ))}
        {extra}
      </div>
    </div>
  );
}
