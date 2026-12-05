import { CreaturePhoto } from './Photo';
import { photoFor } from '../data/photos';
import { useMemo, useState } from 'react';
import { Modal } from './Modal';
import { closeSheet, openSheet, selectCreature } from '../lib/ui';
import { CREATURES } from '../data/creatures';
import { T, txt, useLang } from '../lib/i18n';
import { FilterBar, matches, type Filters } from './catalog';
import { Icon } from './Icon';
import { useStore } from '../lib/store';
import { settingsStore } from '../lib/storage';
import { fmtDepth } from '../lib/units';

export default function Encyclopedia() {
  const lang = useLang();
  const units = useStore(settingsStore, (s) => s.units);
  const [f, setF] = useState<Filters>({ q: '', zone: 'all', cat: 'all' });
  const list = useMemo(() => CREATURES.filter((c) => matches(c, f)), [f]);
  return (
    <Modal title={{ zh: '海洋百科', en: 'Ocean Encyclopedia' }} onClose={closeSheet} onBack={() => openSheet({ kind: 'menu' })} wide testid="encyclopedia">
      <div className="search">
        <Icon name="search" />
        <input type="search" value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} placeholder={txt({ zh: '搜索动物名字', en: 'Search animals' }, lang)} aria-label={txt({ zh: '搜索', en: 'Search' }, lang)} data-testid="search" />
      </div>
      <FilterBar f={f} set={setF} />
      <p className="count">
        <T v={{ zh: `共 ${list.length} 种`, en: `${list.length} animals` }} inline />
      </p>
      <div className="card-grid">
        {list.map((c) => (
          <button key={c.id} type="button" className="card" onClick={() => selectCreature(c.id)} data-testid={`card-${c.id}`}>
            <span className={`card-art ${photoFor(c.id) ? 'has-photo' : ''}`}>
              <CreaturePhoto id={c.id} />
            </span>
            <span className="card-name">
              <T v={c.name} />
            </span>
            <span className="card-depth">{fmtDepth(c.displayDepth, units, lang === 'en' ? 'en' : 'zh')}</span>
          </button>
        ))}
        {list.length === 0 && (
          <p className="hint">
            <T v={{ zh: '没有找到。换个词试试？', en: 'Nothing found. Try another word?' }} />
          </p>
        )}
      </div>
    </Modal>
  );
}
