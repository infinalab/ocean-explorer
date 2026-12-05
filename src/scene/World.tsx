import { useCallback, useMemo } from 'react';
import { cameraStore } from './camera';
import { computeLayout } from './layout';
import { computeFeatures } from './Features';
import { CreatureSprite } from './CreatureSprite';
import { LandmarkIcon } from './LandmarkIcon';
import { useStore } from '../lib/store';
import { progressStore, settingsStore } from '../lib/storage';
import { uiStore, selectCreature, openSheet } from '../lib/ui';
import { depthToDocY, DOCUMENT_VH } from '../lib/depthMap';
import { LANDMARKS } from '../data/landmarks';
import { DISCOVERIES } from '../data/discoveries';
import { ZONES, MAX_DEPTH } from '../data/zones';
import { T, useLang } from '../lib/i18n';
import { fmtDepth } from '../lib/units';
import { Icon } from '../ui/Icon';
import { Sky } from './Sky';
import { sfx, unlockAudio } from '../lib/audio';
import { discover } from '../lib/progress';

/** Depth ticks: denser near the surface. */
function markerDepths(): number[] {
  const out: number[] = [];
  for (let d = 10; d < 200; d += 10) out.push(d);
  for (let d = 200; d < 1000; d += 50) out.push(d);
  for (let d = 1000; d < 4000; d += 250) out.push(d);
  for (let d = 4000; d < MAX_DEPTH; d += 500) out.push(d);
  return out;
}
const MARKERS = markerDepths();

export function World() {
  const vh = useStore(cameraStore, (s) => s.vh);
  const vw = useStore(cameraStore, (s) => s.vw);
  // Re-render the window only when we move ~1/4 screen.
  const bucket = useStore(cameraStore, (s) => Math.floor(s.scrollY / (s.vh * 0.25)));
  const discovered = useStore(progressStore, (s) => s.discovered);
  const units = useStore(settingsStore, (s) => s.units);
  const selected = useStore(uiStore, (s) => s.selected);
  const sonarUntil = useStore(uiStore, (s) => s.sonarUntil);
  const lang = useLang();

  const layout = useMemo(() => computeLayout(vw, vh), [vw, vh]);
  const features = useMemo(() => computeFeatures(vw, vh), [vw, vh]);

  const top = bucket * vh * 0.25 - vh * 1.2;
  const bottom = bucket * vh * 0.25 + vh * 2.4;
  const inWin = (y0: number, h: number) => y0 + h >= top && y0 <= bottom;
  const sonarOn = sonarUntil > Date.now();

  const onOpen = useCallback((id: string) => {
    unlockAudio();
    sfx('tap');
    const c = layout.find((p) => p.c.id === id);
    if (c && discover(id, c.c.displayDepth)) sfx('chime');
    selectCreature(id);
  }, [layout]);

  return (
    <div className="world" style={{ height: DOCUMENT_VH * vh }}>
      <Sky />
      {features.filter((f) => inWin(f.top, f.height)).map((f) => (
        <div key={f.key} className="feature" style={{ top: f.top, height: f.height }}>
          {f.render()}
        </div>
      ))}

      {ZONES.slice(1).map((z) => {
        const y = depthToDocY(z.range[0], vh);
        if (!inWin(y - 80, 160)) return null;
        return (
          <div key={z.id} className="zone-line" style={{ top: y }}>
            <span className="zone-line-label">
              <T v={z.name} inline />
              <small>{fmtDepth(z.range[0], units, lang === 'en' ? 'en' : 'zh')}</small>
            </span>
          </div>
        );
      })}

      {MARKERS.map((d) => {
        const y = depthToDocY(d, vh);
        if (!inWin(y, 1)) return null;
        return (
          <div key={d} className="tick" style={{ top: y }} aria-hidden="true">
            <span>{fmtDepth(d, units, 'en')}</span>
          </div>
        );
      })}

      {LANDMARKS.map((l, i) => {
        const y = depthToDocY(l.depth, vh);
        if (!inWin(y - 60, 120)) return null;
        return (
          <div key={l.id} className={`landmark ${l.kind} ${i % 2 ? 'alt' : ''}`} style={{ top: y }}>
            <div className="landmark-line" />
            <div className="landmark-card">
              <LandmarkIcon kind={l.icon} size={46} />
              <div>
                <strong>
                  <T v={l.title} />
                </strong>
                <span className="landmark-depth">{fmtDepth(l.depth, units, lang === 'en' ? 'en' : 'zh')}</span>
                <p>
                  <T v={l.text} />
                </p>
              </div>
            </div>
          </div>
        );
      })}

      {DISCOVERIES.map((d, i) => {
        const y = depthToDocY(d.depth, vh);
        if (!inWin(y - 60, 120)) return null;
        return (
          <button key={d.id} type="button" className={`discovery-bubble ${i % 2 ? 'right' : 'left'}`} style={{ top: y }} onClick={() => { unlockAudio(); sfx('tap'); openSheet({ kind: 'discovery', id: d.id }); }}>
            <span className="db-orb">
              <Icon name="flask" size={26} />
            </span>
            <span className="db-text">
              <T v={d.title} />
            </span>
          </button>
        );
      })}

      {layout.map((p) =>
        inWin(p.docY - p.h, p.h * 2) ? (
          <CreatureSprite key={p.c.id} p={p} docTop={top} discovered={!!discovered[p.c.id]} selected={selected === p.c.id} sonar={sonarOn} onOpen={onOpen} />
        ) : null,
      )}

      <div className="bottom-plaque" style={{ top: depthToDocY(MAX_DEPTH, vh) + vh * 0.08 }}>
        <T v={{ zh: '挑战者深渊 · 约10,935米', en: 'Challenger Deep · about 10,935 m' }} />
        <button type="button" className="pill-btn glow" onClick={() => openSheet({ kind: 'ending' })}>
          <Icon name="trophy" />
          <T v={{ zh: '查看我的探险总结', en: 'See my expedition' }} />
        </button>
      </div>
    </div>
  );
}
