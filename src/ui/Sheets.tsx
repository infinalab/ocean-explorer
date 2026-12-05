import { PHOTOS } from '../data/photos';
import { lazy, Suspense } from 'react';
import { useStore } from '../lib/store';
import { uiStore, closeSheet, openSheet, selectCreature } from '../lib/ui';
import { Modal } from './Modal';
import { T, useLang } from '../lib/i18n';
import { Icon, type IconName } from './Icon';
import { settingsStore, updateSettings, resetProgress, progressStore } from '../lib/storage';
import { SOURCES } from '../data/sources';
import { DISCOVERIES, type ExperienceId } from '../data/discoveries';
import { ZONES } from '../data/zones';
import { CREATURE_BY_ID } from '../data/creatures';
import { glideToDepth } from '../scene/camera';
import { fmtDepth } from '../lib/units';
import { SpeakButton, biItems } from './Speak';
import { speechSupported } from '../lib/speech';
import { audioSupported, sfx } from '../lib/audio';
import type { Bi } from '../data/schema';
import { SUB_COLORS } from './Submarine';
import { useState } from 'react';

const Encyclopedia = lazy(() => import('./Encyclopedia'));
const Collection = lazy(() => import('./Collection'));
const GameHub = lazy(() => import('../games/GameHub'));
const Experience = lazy(() => import('../experiences/Experience'));
const GuidedPicker = lazy(() => import('../guided/GuidedPicker'));
const Ending = lazy(() => import('./Ending'));

export default function Sheets() {
  const sheet = useStore(uiStore, (s) => s.sheet);
  const fallback = <div className="modal-backdrop" />;
  switch (sheet.kind) {
    case 'menu':
      return <Menu />;
    case 'settings':
      return <Settings />;
    case 'sources':
      return <Sources />;
    case 'jump':
      return <Jump />;
    case 'discovery':
      return <DiscoverySheet id={sheet.id} />;
    case 'encyclopedia':
      return (
        <Suspense fallback={fallback}>
          <Encyclopedia />
        </Suspense>
      );
    case 'collection':
      return (
        <Suspense fallback={fallback}>
          <Collection />
        </Suspense>
      );
    case 'games':
      return (
        <Suspense fallback={fallback}>
          <GameHub initial={sheet.game} />
        </Suspense>
      );
    case 'experience':
      return (
        <Suspense fallback={fallback}>
          <Experience id={sheet.id} />
        </Suspense>
      );
    case 'guided':
      return (
        <Suspense fallback={fallback}>
          <GuidedPicker />
        </Suspense>
      );
    case 'ending':
      return (
        <Suspense fallback={fallback}>
          <Ending />
        </Suspense>
      );
    default:
      return null;
  }
}

/* ---------------- Menu ---------------- */
function Tile({ icon, title, sub, onClick, accent, testid }: { icon: IconName; title: Bi; sub: Bi; onClick: () => void; accent?: string; testid?: string }) {
  return (
    <button type="button" className="tile" style={{ ['--tile' as string]: accent }} onClick={() => { sfx('tap'); onClick(); }} data-testid={testid}>
      <span className="tile-icon">
        <Icon name={icon} size={30} />
      </span>
      <span className="tile-title">
        <T v={title} />
      </span>
      <span className="tile-sub">
        <T v={sub} />
      </span>
    </button>
  );
}

function Menu() {
  return (
    <Modal title={{ zh: '深海探险家', en: 'Ocean Explorer' }} onClose={closeSheet} testid="menu">
      <div className="tiles">
        <Tile icon="compass" accent="#3fc6e0" title={{ zh: '自由探索', en: 'Free Exploration' }} sub={{ zh: '慢慢往下潜', en: 'Dive at your own pace' }} onClick={closeSheet} testid="tile-explore" />
        <Tile icon="play" accent="#5fe3d0" title={{ zh: '导览潜水', en: 'Guided Dive' }} sub={{ zh: '跟着讲解一起潜水', en: 'A narrated journey' }} onClick={() => openSheet({ kind: 'guided' })} testid="tile-guided" />
        <Tile icon="book" accent="#ffc94a" title={{ zh: '海洋百科', en: 'Ocean Encyclopedia' }} sub={{ zh: '查找所有动物', en: 'Look up every animal' }} onClick={() => openSheet({ kind: 'encyclopedia' })} testid="tile-encyclopedia" />
        <Tile icon="star" accent="#ff9fb0" title={{ zh: '我的海洋图鉴', en: 'My Ocean Collection' }} sub={{ zh: '我发现的动物', en: 'Animals I found' }} onClick={() => openSheet({ kind: 'collection' })} testid="tile-collection" />
        <Tile icon="game" accent="#b49bff" title={{ zh: '小游戏', en: 'Mini-Games' }} sub={{ zh: '找一找、比一比', en: 'Find, compare, play' }} onClick={() => openSheet({ kind: 'games' })} testid="tile-games" />
        <Tile icon="ruler" accent="#7fd1ff" title={{ zh: '比比谁大', en: 'Size Compare' }} sub={{ zh: '按真实比例', en: 'True relative scale' }} onClick={() => openSheet({ kind: 'experience', id: 'size-compare' })} testid="tile-size" />
        <Tile icon="map" accent="#ffb38a" title={{ zh: '珠峰与海沟', en: 'Everest vs. the Deep' }} sub={{ zh: '海有多深？', en: 'How deep is the sea?' }} onClick={() => openSheet({ kind: 'experience', id: 'everest' })} testid="tile-everest" />
        <Tile icon="flask" accent="#6fffd0" title={{ zh: '科学小实验', en: 'Science Lab' }} sub={{ zh: '光、压力、发光', en: 'Light, pressure, glow' }} onClick={() => openSheet({ kind: 'experience', id: 'light-lab' })} testid="tile-lab" />
        <Tile icon="gear" accent="#c7d3dd" title={{ zh: '设置', en: 'Settings' }} sub={{ zh: '语言、声音、动画', en: 'Language, sound, motion' }} onClick={() => openSheet({ kind: 'settings' })} testid="tile-settings" />
        <Tile icon="info" accent="#c7d3dd" title={{ zh: '资料来源', en: 'Sources & Credits' }} sub={{ zh: '科学资料与版权', en: 'Science & attribution' }} onClick={() => openSheet({ kind: 'sources' })} testid="tile-sources" />
      </div>
    </Modal>
  );
}

/* ---------------- Settings ---------------- */
/** Center-crops an image file to a small square JPEG data URL (kept in localStorage only). */
async function pilotFromFile(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const side = Math.min(img.naturalWidth, img.naturalHeight);
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    c.getContext('2d')!.drawImage(img, (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2.6, side, side, 0, 0, 256, 256);
    return c.toDataURL('image/jpeg', 0.85);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function Toggle({ label, on, onChange, testid, disabled }: { label: Bi; on: boolean; onChange: (v: boolean) => void; testid?: string; disabled?: boolean }) {
  return (
    <label className={`setting-row ${disabled ? 'disabled' : ''}`}>
      <span>
        <T v={label} />
      </span>
      <button type="button" role="switch" aria-checked={on} className={`switch ${on ? 'on' : ''}`} onClick={() => onChange(!on)} data-testid={testid} disabled={disabled}>
        <span />
      </button>
    </label>
  );
}

function Seg<V extends string>({ value, options, onChange, testid }: { value: V; options: { v: V; label: string }[]; onChange: (v: V) => void; testid?: string }) {
  return (
    <div className="seg" role="radiogroup" data-testid={testid}>
      {options.map((o) => (
        <button key={o.v} type="button" role="radio" aria-checked={value === o.v} className={value === o.v ? 'on' : ''} onClick={() => onChange(o.v)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Settings() {
  const s = useStore(settingsStore);
  const [confirm, setConfirm] = useState(false);
  return (
    <Modal title={{ zh: '设置', en: 'Settings' }} onClose={closeSheet} onBack={() => openSheet({ kind: 'menu' })} testid="settings">
      <div className="settings">
        <div className="setting-row">
          <span>
            <T v={{ zh: '语言', en: 'Language' }} />
          </span>
          <Seg value={s.lang} onChange={(lang) => updateSettings({ lang })} testid="lang-seg" options={[{ v: 'bi', label: '中文 + English' }, { v: 'zh', label: '中文' }, { v: 'en', label: 'English' }]} />
        </div>
        <div className="setting-row">
          <span>
            <T v={{ zh: '单位', en: 'Units' }} />
          </span>
          <Seg value={s.units} onChange={(units) => updateSettings({ units })} testid="units-seg" options={[{ v: 'm', label: '米 m' }, { v: 'ft', label: '英尺 ft' }]} />
        </div>
        <Toggle label={{ zh: '声音（总开关）', en: 'Sound (master)' }} on={s.sound} onChange={(sound) => updateSettings({ sound })} testid="set-sound" disabled={!audioSupported && !speechSupported} />
        <div className={`setting-row ${!s.sound ? 'disabled' : ''}`}>
          <span>
            <T v={{ zh: '音量', en: 'Volume' }} />
          </span>
          <input type="range" min={0} max={1} step={0.05} value={s.volume} onChange={(e) => updateSettings({ volume: +e.target.value })} aria-label="Volume" disabled={!s.sound} />
        </div>
        <Toggle label={{ zh: '海底环境音', en: 'Ambient ocean sound' }} on={s.ambient} onChange={(ambient) => updateSettings({ ambient })} disabled={!s.sound} />
        <Toggle label={{ zh: '自动讲解', en: 'Automatic narration' }} on={s.narration} onChange={(narration) => updateSettings({ narration })} testid="set-narration" disabled={!s.sound || !speechSupported} />
        {!speechSupported && (
          <p className="hint">
            <T v={{ zh: '这个浏览器不支持朗读功能。', en: 'Speech is not available in this browser.' }} />
          </p>
        )}
        <Toggle label={{ zh: '减少动画', en: 'Reduce motion' }} on={s.reducedMotion} onChange={(reducedMotion) => updateSettings({ reducedMotion })} testid="set-reduced" />
        <Toggle label={{ zh: '深海手电筒模式', en: 'Deep-sea flashlight mode' }} on={s.flashlight} onChange={(flashlight) => updateSettings({ flashlight })} testid="set-flashlight" />
        <Toggle label={{ zh: '潜水艇车灯', en: 'Submarine headlights' }} on={s.headlights} onChange={(headlights) => updateSettings({ headlights })} />
        <Toggle label={{ zh: '小探险家坐在潜水艇里', en: 'Explorer rides in the submarine' }} on={s.showPilot} onChange={(showPilot) => updateSettings({ showPilot })} testid="set-pilot" />
        {s.showPilot && (
          <div className="setting-row">
            <span>
              <T v={{ zh: '驾驶员照片（只保存在这台设备上）', en: 'Pilot photo (saved only on this device)' }} />
            </span>
            <span className="confirm">
              <label className="pill-btn ghost">
                <Icon name="camera" />
                <T v={{ zh: '换照片', en: 'Choose photo' }} inline />
                <input type="file" accept="image/*" hidden onChange={(e) => e.target.files?.[0] && pilotFromFile(e.target.files[0]).then((pilotPhoto) => updateSettings({ pilotPhoto }))} data-testid="pilot-file" />
              </label>
              {s.pilotPhoto && (
                <button type="button" className="pill-btn ghost" onClick={() => updateSettings({ pilotPhoto: null })}>
                  <T v={{ zh: '恢复默认', en: 'Use default' }} inline />
                </button>
              )}
            </span>
          </div>
        )}
        <div className="setting-row">
          <span>
            <T v={{ zh: '潜水艇颜色', en: 'Submarine color' }} />
          </span>
          <div className="swatches">
            {SUB_COLORS.map((c) => (
              <button key={c} type="button" className={`swatch ${c === s.subColor ? 'on' : ''}`} style={{ background: c }} aria-label={c} onClick={() => updateSettings({ subColor: c })} />
            ))}
          </div>
        </div>
        <div className="setting-row danger">
          <span>
            <T v={{ zh: '清除我的发现记录', en: 'Reset my discoveries' }} />
          </span>
          {confirm ? (
            <span className="confirm">
              <button type="button" className="pill-btn" onClick={() => { resetProgress(); setConfirm(false); }}>
                <T v={{ zh: '确定清除', en: 'Yes, reset' }} inline />
              </button>
              <button type="button" className="pill-btn ghost" onClick={() => setConfirm(false)}>
                <T v={{ zh: '取消', en: 'Cancel' }} inline />
              </button>
            </span>
          ) : (
            <button type="button" className="pill-btn ghost" onClick={() => setConfirm(true)}>
              <T v={{ zh: '清除', en: 'Reset' }} inline />
            </button>
          )}
        </div>
        <p className="hint">
          <T v={{ zh: '所有记录只保存在这台设备上，不需要登录。', en: 'Everything is saved only on this device. No login needed.' }} />
        </p>
      </div>
    </Modal>
  );
}

/* ---------------- Sources ---------------- */
function Sources() {
  return (
    <Modal title={{ zh: '资料来源与版权', en: 'Sources & Credits' }} onClose={closeSheet} onBack={() => openSheet({ kind: 'menu' })} testid="sources">
      <div className="prose">
        <p>
          <T v={{ zh: '所有动物插图、界面和声音都是为本项目原创的（插图非真实比例，声音为合成的示意声音，不是真实录音）。动物照片来自维基共享资源（Wikimedia Commons），均为公有领域或知识共享（CC）授权，作者和授权见下方。', en: 'All animal illustrations, interface art and sounds are original to this project (illustrations are not to scale; sounds are synthesized illustrations, not recordings). Animal photos come from Wikimedia Commons under public-domain or Creative Commons licences; authors and licences are listed below.' }} />
        </p>
        <p>
          <T v={{ zh: '科学资料参考了以下机构。深度和体长为常见范围，经过四舍五入；资料不足之处已注明"不确定"。', en: 'Science content draws on the organisations below. Depths and sizes are typical ranges, rounded; where data is limited it is marked as uncertain.' }} />
        </p>
        <ul className="source-list">
          {SOURCES.map((s) => (
            <li key={s.id}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.org}
              </a>
              {s.title !== s.org && <span> — {s.title}</span>}
            </li>
          ))}
        </ul>
        <details className="photo-credits">
          <summary>
            <T v={{ zh: `照片作者与授权（${Object.keys(PHOTOS).length} 张）`, en: `Photo credits (${Object.keys(PHOTOS).length})` }} inline />
          </summary>
          <ul className="source-list">
            {Object.entries(PHOTOS).map(([id, p]) => (
              <li key={id}>
                <T v={CREATURE_BY_ID[id]?.name ?? { zh: id, en: id }} inline />: <a href={p.source} target="_blank" rel="noopener noreferrer">{p.author}</a> · {p.licenseUrl ? <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer">{p.license}</a> : p.license}
              </li>
            ))}
          </ul>
        </details>
        <p className="hint">
          <T v={{ zh: '温度、阳光等仪表数值为典型海洋的示意值。模拟实验经过简化，已标注"简化模拟"。', en: 'Instrument temperature and light values are illustrative typical-ocean values. Simulations are simplified and labelled as such.' }} />
        </p>
        <p className="hint">Inspired by the idea of a continuous descent popularised by neal.fun's "The Deep Sea"; no code, art or text from it is used.</p>
      </div>
    </Modal>
  );
}

/* ---------------- Jump to depth ---------------- */
function Jump() {
  const discovered = useStore(progressStore, (s) => s.discovered);
  const units = useStore(settingsStore, (s) => s.units);
  const reduced = useStore(settingsStore, (s) => s.reducedMotion);
  const lang = useLang();
  const go = (d: number) => {
    closeSheet();
    sfx('whoosh');
    glideToDepth(d, { reduced });
  };
  const found = Object.entries(discovered)
    .map(([id, d]) => ({ c: CREATURE_BY_ID[id], d }))
    .filter((x) => x.c)
    .sort((a, b) => a.c.displayDepth - b.c.displayDepth);
  return (
    <Modal title={{ zh: '跳到哪里？', en: 'Jump to…' }} onClose={closeSheet} testid="jump">
      <h3 className="section-title">
        <T v={{ zh: '海洋分层', en: 'Ocean zones' }} inline />
      </h3>
      <div className="jump-zones">
        <button type="button" className="jump-zone z-surface" onClick={() => go(0)}>
          <strong>
            <T v={{ zh: '海面', en: 'Surface' }} />
          </strong>
          <span>0 m</span>
        </button>
        {ZONES.map((z) => (
          <button key={z.id} type="button" className={`jump-zone z-${z.id}`} onClick={() => go(z.range[0] + (z.id === 'sunlight' ? 5 : 20))} data-testid={`jump-${z.id}`}>
            <strong>
              <T v={z.name} />
            </strong>
            <span>{fmtDepth(z.range[0], units, lang === 'en' ? 'en' : 'zh')}</span>
          </button>
        ))}
        <button type="button" className="jump-zone z-bottom" onClick={() => go(10935)} data-testid="jump-bottom">
          <strong>
            <T v={{ zh: '挑战者深渊', en: 'Challenger Deep' }} />
          </strong>
          <span>10,935 m</span>
        </button>
      </div>
      <h3 className="section-title">
        <T v={{ zh: '我发现过的动物', en: 'Animals I have found' }} inline />
      </h3>
      {found.length === 0 ? (
        <p className="hint">
          <T v={{ zh: '还没有发现动物。点一点游过的动物就能收集它们！', en: 'No animals yet. Tap animals as they swim by to collect them!' }} />
        </p>
      ) : (
        <div className="jump-list">
          {found.map(({ c }) => (
            <button key={c.id} type="button" className="chip" onClick={() => go(c.displayDepth)}>
              <T v={c.name} inline />
              <small>{fmtDepth(c.displayDepth, units, 'en')}</small>
            </button>
          ))}
        </div>
      )}
    </Modal>
  );
}

/* ---------------- Science discovery ---------------- */
function DiscoverySheet({ id }: { id: string }) {
  const d = DISCOVERIES.find((x) => x.id === id);
  const lang = useLang();
  const [more, setMore] = useState(false);
  if (!d) return null;
  return (
    <Modal title={d.title} onClose={closeSheet} testid="discovery">
      <div className="prose">
        <span className={`tag ${d.tag}`}>
          <T v={d.tag === 'real' ? { zh: '真实科学', en: 'Real science' } : { zh: '真实科学 + 简化模拟', en: 'Real science + simplified simulation' }} inline />
        </span>
        <p className="lead">
          <T v={d.kid} />
        </p>
        <SpeakButton id={`disc-${d.id}`} items={biItems(d.kid, lang)} label={{ zh: '读给我听', en: 'Read aloud' }} />
        {d.experience && (
          <button type="button" className="pill-btn primary" onClick={() => openSheet({ kind: 'experience', id: d.experience as ExperienceId })} data-testid="open-experience">
            <Icon name="flask" />
            <T v={{ zh: '动手试一试', en: 'Try it yourself' }} />
          </button>
        )}
        <button type="button" className="more-btn" onClick={() => setMore((v) => !v)} aria-expanded={more}>
          <T v={{ zh: '给大人看的更多内容', en: 'More for grown-ups' }} inline />
          <Icon name={more ? 'up' : 'down'} size={18} />
        </button>
        {more && (
          <p>
            <T v={d.more} />
          </p>
        )}
      </div>
    </Modal>
  );
}

export { selectCreature };
