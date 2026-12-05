import { guidedStore } from '../guided/guided';
import { useEffect, useRef, useState } from 'react';
import { useStore } from '../lib/store';
import { cameraStore, autoStore, startAutoDescent, stopMotion, glideToDepth } from '../scene/camera';
import { settingsStore, progressStore, updateSettings, type LangMode } from '../lib/storage';
import { uiStore, openSheet, pushToast } from '../lib/ui';
import { zoneAt, ZONES, MAX_DEPTH } from '../data/zones';
import { pressureAtm, temperatureC, sunlightFraction } from '../lib/physics';
import { T, txt, useLang, primaryLang } from '../lib/i18n';
import { fmtDepth } from '../lib/units';
import { Icon } from './Icon';
import { sfx, unlockAudio } from '../lib/audio';
import { CREATURES, CREATURE_BY_ID } from '../data/creatures';
import { discover, recordDepth, recordBottom } from '../lib/progress';
import { speak, stopSpeech } from '../lib/speech';
import { CreatureArt } from '../creatures/art';

/* ---------------- Instruments ---------------- */
export function Instruments() {
  const depth = useStore(cameraStore, (s) => Math.round(s.depth));
  const units = useStore(settingsStore, (s) => s.units);
  const count = useStore(progressStore, (s) => Object.keys(s.discovered).length);
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const zone = zoneAt(depth);
  const light = sunlightFraction(depth) * 100;
  const lightStr = light >= 1 ? `${Math.round(light)}%` : light >= 0.01 ? `${light.toFixed(2)}%` : '0%';
  const p = pressureAtm(depth);
  const pl = primaryLang(lang);
  return (
    <div className={`instruments ${open ? 'open' : ''}`} data-zone={zone.id}>
      <button type="button" className="inst-main" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={txt({ zh: '仪表盘', en: 'Instruments' }, lang)}>
        <span className="inst-depth" data-testid="depth-readout">
          {fmtDepth(depth, units, pl)}
        </span>
        <span className="inst-zone" data-testid="zone-readout">
          <T v={zone.name} inline />
        </span>
      </button>
      <dl className="inst-grid">
        <div>
          <dt>
            <T v={{ zh: '水压', en: 'Pressure' }} inline />
          </dt>
          <dd>≈ {p < 10 ? p.toFixed(1) : Math.round(p).toLocaleString()} atm</dd>
        </div>
        <div>
          <dt>
            <T v={{ zh: '水温*', en: 'Temp*' }} inline />
          </dt>
          <dd>{units === 'ft' ? `${Math.round(temperatureC(depth) * 1.8 + 32)}°F` : `${temperatureC(depth).toFixed(1)}°C`}</dd>
        </div>
        <div>
          <dt>
            <T v={{ zh: '阳光', en: 'Sunlight' }} inline />
          </dt>
          <dd>{lightStr}</dd>
        </div>
        <div>
          <dt>
            <T v={{ zh: '已发现', en: 'Found' }} inline />
          </dt>
          <dd>
            {count} / {CREATURES.length}
          </dd>
        </div>
        <p className="inst-note">
          <T v={{ zh: '*典型海洋示意值，各地不同', en: '*Typical illustrative values; real oceans vary' }} />
        </p>
      </dl>
    </div>
  );
}

/* ---------------- Depth gauge (tap to jump) ---------------- */
export function DepthGauge() {
  const depth = useStore(cameraStore, (s) => s.depth);
  const reduced = useStore(settingsStore, (s) => s.reducedMotion);
  const lang = useLang();
  const ref = useRef<HTMLDivElement>(null);
  // Gauge uses a gentle log scale so all zones are tappable.
  const toF = (d: number) => Math.log10(1 + d) / Math.log10(1 + MAX_DEPTH);
  const fromF = (f: number) => Math.pow(10, f * Math.log10(1 + MAX_DEPTH)) - 1;
  return (
    <div
      ref={ref}
      className="gauge"
      role="slider"
      tabIndex={0}
      aria-label={txt({ zh: '深度：点击跳转', en: 'Depth: tap to jump' }, lang)}
      aria-valuemin={0}
      aria-valuemax={MAX_DEPTH}
      aria-valuenow={Math.round(depth)}
      onClick={(e) => {
        const r = ref.current!.getBoundingClientRect();
        const f = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
        sfx('whoosh');
        glideToDepth(fromF(f), { reduced });
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowDown') glideToDepth(fromF(Math.min(1, toF(depth) + 0.05)), { reduced });
        if (e.key === 'ArrowUp') glideToDepth(fromF(Math.max(0, toF(depth) - 0.05)), { reduced });
      }}
    >
      {ZONES.map((z) => (
        <div key={z.id} className={`gauge-seg z-${z.id}`} style={{ top: `${toF(z.range[0]) * 100}%`, height: `${(toF(z.range[1]) - toF(z.range[0])) * 100}%` }} title={txt(z.name, lang)} />
      ))}
      <div className="gauge-mark" style={{ top: `${toF(depth) * 100}%` }} />
    </div>
  );
}

/* ---------------- Control dock ---------------- */
function DockBtn({ icon, label, onClick, active, testid }: { icon: Parameters<typeof Icon>[0]['name']; label: { zh: string; en: string }; onClick: () => void; active?: boolean; testid?: string }) {
  const lang = useLang();
  return (
    <button type="button" className={`dock-btn ${active ? 'active' : ''}`} onClick={onClick} aria-label={txt(label, lang)} aria-pressed={active} data-testid={testid}>
      <Icon name={icon} size={26} />
      <span className="dock-label">
        <T v={label} />
      </span>
    </button>
  );
}

export function ControlDock() {
  const auto = useStore(autoStore, (s) => s.running);
  const headlights = useStore(settingsStore, (s) => s.headlights);
  const flashlight = useStore(settingsStore, (s) => s.flashlight);
  const reduced = useStore(settingsStore, (s) => s.reducedMotion);
  const deep = useStore(cameraStore, (s) => s.depth > 250);

  const photo = () => {
    unlockAudio();
    sfx('shutter');
    uiStore.set((s) => ({ ...s, flashAt: Date.now() }));
    const vhh = window.innerHeight;
    const vww = window.innerWidth;
    const ids: string[] = [];
    document.querySelectorAll<HTMLElement>('.creature').forEach((el) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      if (cx > 0 && cx < vww && cy > vhh * 0.05 && cy < vhh * 0.95 && el.dataset.id) ids.push(el.dataset.id);
    });
    const depth = cameraStore.get().depth;
    ids.forEach((id) => discover(id, depth, true));
    if (ids.length)
      pushToast({ kind: 'photo', title: { zh: `拍到了 ${ids.length} 种动物！`, en: `You photographed ${ids.length} animal${ids.length > 1 ? 's' : ''}!` }, creatureIds: ids.slice(0, 3) }, 4200);
    else pushToast({ kind: 'info', title: { zh: '这里没有动物，靠近一点再拍吧！', en: 'No animals here. Get closer and try again!' } });
  };

  return (
    <nav className="dock" aria-label="Submarine controls">
      <DockBtn
        icon={auto ? 'pause' : 'play'}
        label={auto ? { zh: '暂停', en: 'Pause' } : { zh: '自动下潜', en: 'Auto dive' }}
        active={auto}
        testid="btn-auto"
        onClick={() => {
          unlockAudio();
          if (auto) stopMotion();
          else startAutoDescent();
        }}
      />
      <DockBtn
        icon="sonar"
        label={{ zh: '声呐', en: 'Sonar' }}
        testid="btn-sonar"
        onClick={() => {
          unlockAudio();
          sfx('ping');
          uiStore.set((s) => ({ ...s, sonarUntil: Date.now() + 3500 }));
        }}
      />
      <DockBtn icon="camera" label={{ zh: '拍照', en: 'Photo' }} onClick={photo} testid="btn-photo" />
      <DockBtn
        icon={deep ? 'flashlight' : 'light'}
        label={deep ? { zh: '手电筒', en: 'Flashlight' } : { zh: '车灯', en: 'Lights' }}
        active={deep ? flashlight : headlights}
        testid="btn-light"
        onClick={() => {
          sfx('tap');
          if (deep) updateSettings({ flashlight: !flashlight });
          else updateSettings({ headlights: !headlights });
        }}
      />
      <DockBtn
        icon="up"
        label={{ zh: '回到海面', en: 'Surface' }}
        testid="btn-surface"
        onClick={() => {
          sfx('whoosh');
          glideToDepth(0, { reduced, maxMs: 5000 });
        }}
      />
      <DockBtn icon="map" label={{ zh: '跳转', en: 'Jump' }} onClick={() => openSheet({ kind: 'jump' })} testid="btn-jump" />
    </nav>
  );
}

/* ---------------- Top bar ---------------- */
const LANG_CYCLE: LangMode[] = ['bi', 'zh', 'en'];
const LANG_LABEL: Record<LangMode, string> = { bi: '中/EN', zh: '中文', en: 'EN' };

export function TopBar() {
  const lang = useLang();
  const sound = useStore(settingsStore, (s) => s.sound);
  const scrolled = useStore(cameraStore, (s) => s.scrollY > s.vh * 0.3);
  return (
    <header className={`topbar ${scrolled ? 'scrolled' : ''}`}>
      <button type="button" className="brand" onClick={() => openSheet({ kind: 'menu' })} aria-label="Ocean Explorer menu">
        <span className="brand-zh">深海探险家</span>
        <span className="brand-en">Ocean Explorer</span>
      </button>
      <div className="top-actions">
        <button
          type="button"
          className="chip-btn"
          data-testid="lang-toggle"
          aria-label={txt({ zh: '切换语言', en: 'Switch language' }, lang)}
          onClick={() => {
            const next = LANG_CYCLE[(LANG_CYCLE.indexOf(lang) + 1) % 3];
            updateSettings({ lang: next });
            sfx('tap');
          }}
        >
          <Icon name="globe" size={20} />
          {LANG_LABEL[lang]}
        </button>
        <button
          type="button"
          className={`round-btn ${sound ? 'on' : ''}`}
          data-testid="sound-toggle"
          aria-pressed={sound}
          aria-label={txt({ zh: '声音', en: 'Sound' }, lang)}
          onClick={() => {
            updateSettings({ sound: !sound });
            if (!sound) setTimeout(() => {
              unlockAudio();
              sfx('chime');
            }, 30);
            else stopSpeech();
          }}
        >
          <Icon name={sound ? 'speaker' : 'speaker-off'} />
        </button>
        <button type="button" className="round-btn" data-testid="menu-btn" aria-label={txt({ zh: '菜单', en: 'Menu' }, lang)} onClick={() => openSheet({ kind: 'menu' })}>
          <Icon name="menu" />
        </button>
      </div>
    </header>
  );
}

/* ---------------- Zone watcher: banner, narration, milestones ---------------- */
export function ZoneWatcher() {
  const zoneId = useStore(cameraStore, (s) => zoneAt(s.depth).id);
  const depthBucket = useStore(cameraStore, (s) => Math.floor(s.depth / 25) * 25);
  const banner = useStore(uiStore, (s) => s.zoneBanner);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    uiStore.set((s) => ({ ...s, zoneBanner: zoneId }));
    const z = ZONES.find((zz) => zz.id === zoneId)!;
    const st = settingsStore.get();
    if (st.narration && st.sound) {
      const items = [];
      if (st.lang !== 'en') items.push({ text: `${z.name.zh}。${z.intro.zh}`, lang: 'zh' as const });
      if (st.lang !== 'zh') items.push({ text: `${z.name.en}. ${z.intro.en}`, lang: 'en' as const });
      speak(items, 'zone');
    }
    const t = setTimeout(() => uiStore.set((s) => ({ ...s, zoneBanner: null })), 3800);
    return () => clearTimeout(t);
  }, [zoneId]);
  useEffect(() => {
    recordDepth(depthBucket);
    if (depthBucket >= MAX_DEPTH - 60) {
      const p = progressStore.get();
      if (p.maxDepth < MAX_DEPTH - 60 || !sessionStorage.getItem('oe-bottom')) {
        sessionStorage.setItem('oe-bottom', '1');
        recordBottom();
        setTimeout(() => openSheet({ kind: 'ending' }), 900);
      }
    }
  }, [depthBucket]);
  if (!banner) return null;
  const z = ZONES.find((zz) => zz.id === banner)!;
  return (
    <div className="zone-banner" role="status" key={banner}>
      <span className="zb-kicker">
        <T v={{ zh: '进入', en: 'Entering' }} inline />
      </span>
      <strong>
        <T v={z.name} />
      </strong>
      <span className="zb-intro">
        <T v={z.intro} />
      </span>
    </div>
  );
}

/* ---------------- Toasts & camera flash ---------------- */
export function Toasts() {
  const toasts = useStore(uiStore, (s) => s.toasts);
  const guided = useStore(guidedStore, (s) => !!s.tour);
  return (
    <div className={`toasts ${guided ? 'above-guide' : ''}`} aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.kind}`}>
          {t.kind === 'achievement' && <Icon name="trophy" size={28} />}
          {t.creatureIds && (
            <span className="toast-photos">
              {t.creatureIds.map((id) => (
                <span key={id} className="polaroid">
                  <CreatureArt spec={CREATURE_BY_ID[id].art} />
                </span>
              ))}
            </span>
          )}
          <span className="toast-text">
            <strong>
              <T v={t.title} />
            </strong>
            {t.sub && (
              <small>
                <T v={t.sub} />
              </small>
            )}
          </span>
        </div>
      ))}
    </div>
  );
}

export function CameraFlash() {
  const at = useStore(uiStore, (s) => s.flashAt);
  if (!at) return null;
  return <div className="camera-flash" key={at} aria-hidden="true" />;
}
