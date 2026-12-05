import { CreaturePhoto } from './Photo';
import { photoFor } from '../data/photos';
import { useMemo, useState } from 'react';
import { Modal } from './Modal';
import { closeSheet, openSheet, selectCreature } from '../lib/ui';
import { CREATURES } from '../data/creatures';
import { CreatureArt } from '../creatures/art';
import { T, useLang } from '../lib/i18n';
import { FilterBar, matches, type Filters } from './catalog';
import { Icon } from './Icon';
import { useStore } from '../lib/store';
import { progressStore, settingsStore } from '../lib/storage';
import { ACHIEVEMENTS } from '../data/achievements';
import { fmtDepth } from '../lib/units';
import { glideToDepth } from '../scene/camera';
import type { Creature } from '../data/schema';

export default function Collection() {
  const p = useStore(progressStore);
  const units = useStore(settingsStore, (s) => s.units);
  const lang = useLang();
  const [f, setF] = useState<Filters>({ q: '', zone: 'all', cat: 'all' });
  const [favOnly, setFavOnly] = useState(false);
  const [mystery, setMystery] = useState<Creature | null>(null);
  const list = useMemo(() => CREATURES.filter((c) => matches(c, f) && (!favOnly || p.favorites.includes(c.id))), [f, favOnly, p.favorites]);
  const found = Object.keys(p.discovered).length;
  const pct = Math.round((found / CREATURES.length) * 100);
  const photos = Object.values(p.discovered).filter((d) => d.photo).length;
  const R = 34;
  const circ = 2 * Math.PI * R;

  return (
    <Modal title={{ zh: '我的海洋图鉴', en: 'My Ocean Collection' }} onClose={closeSheet} onBack={() => openSheet({ kind: 'menu' })} wide testid="collection">
      <div className="collection-head">
        <svg width="90" height="90" viewBox="0 0 90 90" className="ring" aria-hidden="true">
          <circle cx="45" cy="45" r={R} stroke="rgba(255,255,255,0.12)" strokeWidth="10" fill="none" />
          <circle cx="45" cy="45" r={R} stroke="#ffc94a" strokeWidth="10" fill="none" strokeLinecap="round" strokeDasharray={`${(circ * pct) / 100} ${circ}`} transform="rotate(-90 45 45)" />
          <text x="45" y="51" textAnchor="middle" fill="#fff" fontWeight="900" fontSize="18">
            {pct}%
          </text>
        </svg>
        <div className="stats">
          <strong data-testid="collection-count">
            <T v={{ zh: `已发现 ${found} / ${CREATURES.length} 种`, en: `${found} of ${CREATURES.length} found` }} inline />
          </strong>
          <span>
            <T v={{ zh: `照片 ${photos} 张 · 最深 ${fmtDepth(p.maxDepth, units, 'zh')}`, en: `${photos} photos · deepest ${fmtDepth(p.maxDepth, units, 'en')}` }} inline />
          </span>
        </div>
      </div>
      <h3 className="section-title">
        <T v={{ zh: '探险奖章', en: 'Explorer badges' }} inline />
      </h3>
      <div className="badges">
        {ACHIEVEMENTS.map((a) => (
          <div key={a.id} className={`badge ${p.achievements[a.id] ? 'earned' : ''}`} title={a.desc.en}>
            <span className="badge-medal">
              <Icon name={p.achievements[a.id] ? 'trophy' : 'star'} size={24} />
            </span>
            <span className="badge-name">
              <T v={a.title} />
            </span>
            <small>
              <T v={a.desc} inline />
            </small>
          </div>
        ))}
      </div>
      <FilterBar
        f={f}
        set={setF}
        extra={
          <button type="button" className={`chip small ${favOnly ? 'on' : ''}`} onClick={() => setFavOnly((v) => !v)} data-testid="fav-filter">
            <Icon name="heart-fill" size={16} />
            <T v={{ zh: '我最喜欢', en: 'Favorites' }} inline />
          </button>
        }
      />
      <div className="card-grid">
        {list.map((c) => {
          const d = p.discovered[c.id];
          return (
            <button key={c.id} type="button" className={`card ${d ? 'found' : 'unknown'}`} onClick={() => (d ? selectCreature(c.id) : setMystery(c))} data-testid={`col-${c.id}`}>
              <span className={`card-art ${d && photoFor(c.id) ? 'has-photo' : ''}`}>
                {d ? <CreaturePhoto id={c.id} /> : <CreatureArt spec={c.art} silhouette />}
              </span>
              <span className="card-name">{d ? <T v={c.name} /> : <span className="mystery">?</span>}</span>
              {d && (
                <span className="card-depth">
                  {fmtDepth(d.depth, units, lang === 'en' ? 'en' : 'zh')}
                  {d.photo && <Icon name="camera" size={14} />}
                  {p.favorites.includes(c.id) && <Icon name="heart-fill" size={14} />}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {mystery && (
        <div className="mystery-pop" role="dialog" onClick={() => setMystery(null)}>
          <div className="mystery-card" onClick={(e) => e.stopPropagation()}>
            <span className="card-art big">
              <CreatureArt spec={mystery.art} silhouette />
            </span>
            <p>
              <T v={{ zh: `还没发现！它住在大约 ${fmtDepth(mystery.displayDepth, units, 'zh')} 深的地方。`, en: `Not found yet! It lives around ${fmtDepth(mystery.displayDepth, units, 'en')} deep.` }} />
            </p>
            <button
              type="button"
              className="pill-btn primary"
              onClick={() => {
                closeSheet();
                glideToDepth(mystery.displayDepth, { reduced: settingsStore.get().reducedMotion });
              }}
            >
              <Icon name="map" />
              <T v={{ zh: '去找它', en: 'Go find it' }} />
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
