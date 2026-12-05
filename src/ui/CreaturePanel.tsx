import { photoFor, photoSrc } from '../data/photos';
import { PhotoCreditLine } from './Photo';
import { useEffect, useRef, useState } from 'react';
import { useStore } from '../lib/store';
import { uiStore, selectCreature } from '../lib/ui';
import { CREATURE_BY_ID, creatureZone } from '../data/creatures';
import { ZONES } from '../data/zones';
import { CreatureArt, type ArtState } from '../creatures/art';
import { T, useLang } from '../lib/i18n';
import { progressStore, settingsStore } from '../lib/storage';
import { toggleFavorite } from '../lib/progress';
import { fmtDepth, fmtLengthRange, fmtLength } from '../lib/units';
import { SpeakButton, biItems } from './Speak';
import { Icon } from './Icon';
import { SOURCE_BY_ID } from '../data/sources';
import { animalSound, sfx, unlockAudio } from '../lib/audio';
import type { BehaviorId, Bi, Creature } from '../data/schema';
import { speak } from '../lib/speech';
import { glideToDepth } from '../scene/camera';

const ACTION_LABEL: Record<BehaviorId, Bi> = {
  'puffer-inflate': { zh: '让它鼓起来！', en: 'Puff up!' },
  'octopus-color': { zh: '变颜色！', en: 'Change color!' },
  'comb-rainbow': { zh: '看彩虹光！', en: 'Rainbow lights!' },
  'angler-lure': { zh: '开关小灯', en: 'Light on / off' },
  'squid-ink': { zh: '喷墨汁！', en: 'Squirt ink!' },
  'whale-breathe': { zh: '浮上去呼吸', en: 'Breathe at the surface' },
  'seahorse-swim': { zh: '看它怎么游', en: 'Watch it swim' },
  'jelly-pulse': { zh: '一缩一缩地游', en: 'Pulse and swim' },
  'shark-teeth': { zh: '看看牙齿', en: 'Look at the teeth' },
  'glow-flash': { zh: '闪闪发光！', en: 'Glow!' },
  'curl-up': { zh: '缩成一个球', en: 'Roll into a ball' },
  spin: { zh: '转个圈', en: 'Spin around' },
};

const ACTION_EXPLAIN: Partial<Record<BehaviorId, Bi>> = {
  'puffer-inflate': { zh: '河豚遇到危险时会迅速吸进大量的水，把身体胀得圆圆的，让别的动物很难吞下去。', en: 'When in danger, a pufferfish gulps lots of water and swells into a ball that is hard to swallow.' },
  'octopus-color': { zh: '章鱼皮肤里有成千上万个色素细胞，能在不到一秒内改变颜色和花纹。', en: 'Octopus skin has thousands of pigment cells that can change color and pattern in under a second.' },
  'comb-rainbow': { zh: '栉水母用一排排细小的"梳子"划水。彩虹光是梳毛把光散射出来的，不是它自己发的光。', en: 'Comb jellies row with rows of tiny "combs". The rainbow comes from the combs scattering light, not from making light.' },
  'angler-lure': { zh: '鮟鱇鱼头上的"钓竿"末端住着会发光的细菌，可以引诱小动物靠近。', en: 'The tip of the anglerfish lure holds glowing bacteria that attract curious prey.' },
  'squid-ink': { zh: '乌贼喷出墨汁形成一团"烟幕"，趁机溜走。有些深海乌贼喷的是会发光的液体。', en: 'Squid squirt ink as a smokescreen and dash away. Some deep-sea species squirt glowing fluid instead.' },
  'whale-breathe': { zh: '鲸和海豚是哺乳动物，用肺呼吸，必须游到海面，从头顶的喷气孔换气。', en: 'Whales and dolphins are mammals with lungs. They surface to breathe through blowholes on top of their heads.' },
  'seahorse-swim': { zh: '海马竖着身体游泳，靠背上的小鳍每秒扇动很多次来前进。', en: 'Seahorses swim upright, fluttering a small back fin many times per second.' },
  'jelly-pulse': { zh: '水母收缩伞状身体把水推出去，就这样一下一下地向前游。', en: 'A jellyfish squeezes its bell to push water out, moving forward pulse by pulse.' },
  'shark-teeth': { zh: '鲨鱼的牙齿一排排长着，掉了会有新的补上，一生可以换掉成千上万颗牙。', en: 'Shark teeth grow in rows; when one falls out, another moves forward. A shark can go through thousands in a lifetime.' },
  'glow-flash': { zh: '这种动物能发出生物光。在黑暗的深海里，光可以用来交流、伪装或吓退敌人。', en: 'This animal makes its own light. In the dark deep sea, light can be used to communicate, hide or startle predators.' },
  'curl-up': { zh: '遇到危险时，它会像西瓜虫一样卷成一个球，用硬壳保护柔软的肚子。', en: 'When threatened, it rolls into a ball like a pill bug, protecting its soft belly with its hard shell.' },
};

/** Approximate tooth lengths for the comparison card (labelled approximate). */
function TeethCompare() {
  const items = [
    { name: { zh: '人的牙齿', en: 'Human tooth' }, cm: 2, color: '#f4efe4' },
    { name: { zh: '大白鲨牙齿', en: 'Great white tooth' }, cm: 6, color: '#f7f3ea' },
    { name: { zh: '抹香鲸牙齿', en: 'Sperm whale tooth' }, cm: 20, color: '#efe5cf' },
  ];
  const px = 7;
  return (
    <div className="teeth-compare">
      <div className="teeth-row">
        {items.map((t) => (
          <div key={t.cm} className="tooth">
            <svg width={t.cm * px * 0.6} height={t.cm * px} viewBox="0 0 20 40" preserveAspectRatio="none" aria-hidden="true">
              <path d="M2,40 C2,20 6,6 10,0 C14,6 18,20 18,40 Z" fill={t.color} stroke="#a59a83" strokeWidth={1} vectorEffect="non-scaling-stroke" />
            </svg>
            <span>
              <T v={t.name} />
              <small>≈ {t.cm} cm</small>
            </span>
          </div>
        ))}
      </div>
      <p className="note">
        <T v={{ zh: '按比例绘制，数值为大约长度（含牙根），个体差异很大。', en: 'Drawn to scale; approximate lengths including root. Sizes vary a lot.' }} />
      </p>
    </div>
  );
}

export function CreaturePanel() {
  const id = useStore(uiStore, (s) => s.selected);
  const c = id ? CREATURE_BY_ID[id] : null;
  useEffect(() => {
    if (!c) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && selectCreature(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [c]);
  if (!c) return null;
  return <Panel key={c.id} c={c} />;
}

function Panel({ c }: { c: Creature }) {
  const lang = useLang();
  const units = useStore(settingsStore, (s) => s.units);
  const narration = useStore(settingsStore, (s) => s.narration);
  const fav = useStore(progressStore, (s) => s.favorites.includes(c.id));
  const disc = useStore(progressStore, (s) => s.discovered[c.id]);
  const [st, setSt] = useState<ArtState>({ lureOn: true });
  const [acting, setActing] = useState(false);
  const photo = photoFor(c.id);
  const [view, setView] = useState<'photo' | 'art'>(photo ? 'photo' : 'art');
  const [more, setMore] = useState(false);
  const [explain, setExplain] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const closeRef = useRef<HTMLButtonElement>(null);
  const zone = ZONES.find((z) => z.id === creatureZone(c))!;
  const pl = lang === 'en' ? 'en' : 'zh';

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    if (narration) speak([...biItems(c.name, lang), ...biItems(c.kidLine, lang)], 'auto-' + c.id);
    return () => timers.current.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const later = (fn: () => void, ms: number) => timers.current.push(setTimeout(fn, ms));

  const act = () => {
    unlockAudio();
    const b = c.behavior;
    if (!b) return;
    setExplain(true);
    setActing(true);
    later(() => setActing(false), b === 'whale-breathe' ? 3200 : 2400);
    switch (b) {
      case 'puffer-inflate':
        sfx('pop');
        setSt((s) => ({ ...s, inflated: !s.inflated }));
        break;
      case 'angler-lure':
        sfx('tap');
        setSt((s) => ({ ...s, lureOn: !(s.lureOn ?? true) }));
        break;
      case 'octopus-color': {
        const t0 = performance.now();
        const step = () => {
          const t = (performance.now() - t0) / 2600;
          setSt((s) => ({ ...s, colorPhase: Math.sin(Math.min(1, t) * Math.PI) }));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        break;
      }
      case 'squid-ink':
        sfx('whoosh');
        setSt((s) => ({ ...s, ink: true }));
        later(() => setSt((s) => ({ ...s, ink: false })), 2600);
        break;
      case 'shark-teeth':
        setSt((s) => ({ ...s, teeth: !s.teeth }));
        break;
      case 'glow-flash':
        setSt((s) => ({ ...s, flash: true }));
        later(() => setSt((s) => ({ ...s, flash: false })), 2400);
        break;
      default:
        break;
    }
  };

  const sizeStr = fmtLengthRange(c.size.lengthM, units);
  const typ = c.depth.typical;

  return (
    <div className="panel-backdrop" onClick={() => selectCreature(null)}>
      <section className="creature-panel" role="dialog" aria-modal="true" aria-labelledby="cp-title" onClick={(e) => e.stopPropagation()} data-testid="creature-panel">
        <button ref={closeRef} type="button" className="close-btn" onClick={() => selectCreature(null)} aria-label="Close">
          <Icon name="close" />
        </button>
        <div className={`cp-stage z-${zone.id} view-${view}`}>
          {photo && (
            <div className="view-toggle" role="radiogroup" aria-label="Picture type">
              <button type="button" role="radio" aria-checked={view === 'photo'} className={view === 'photo' ? 'on' : ''} onClick={() => setView('photo')} data-testid="view-photo">
                <T v={{ zh: '真实照片', en: 'Photo' }} inline />
              </button>
              <button type="button" role="radio" aria-checked={view === 'art'} className={view === 'art' ? 'on' : ''} onClick={() => setView('art')} data-testid="view-art">
                <T v={{ zh: '插图', en: 'Illustration' }} inline />
              </button>
            </div>
          )}
          {photo && view === 'photo' && (
            <>
              <img className="cp-photo" src={photoSrc(photo)} alt={`${c.name.en} / ${c.name.zh}`} decoding="async" data-testid="cp-photo" />
              <PhotoCreditLine p={photo} className="cp-credit" />
            </>
          )}
          <div hidden={view === 'photo'} className={`cp-art ${acting ? 'acting' : ''} beh-${c.behavior ?? 'none'} ${st.inflated ? 'inflated' : ''} ${st.lureOn === false ? 'lure-off' : ''} ${st.flash ? 'flashing' : ''}`}>
            <CreatureArt spec={c.art} state={st} title={c.name.en} />
          </div>
          {c.behavior && (
            <button type="button" className="action-btn" onClick={() => { setView('art'); act(); }} data-testid="behavior-btn">
              <Icon name="sparkle" size={22} />
              <T v={ACTION_LABEL[c.behavior]} />
            </button>
          )}
          {view === 'art' && (
            <span className="not-to-scale">
              <T v={{ zh: '插图·非真实比例', en: 'Illustration · not to scale' }} inline />
            </span>
          )}
        </div>
        <div className="cp-body">
          <header className="cp-head">
            <h2 id="cp-title">
              {lang !== 'en' && <span className="cp-zh" lang="zh-CN">{c.name.zh}</span>}
              {lang !== 'zh' && <span className="cp-en" lang="en">{c.name.en}</span>}
            </h2>
            <button type="button" className={`fav-btn ${fav ? 'on' : ''}`} onClick={() => { sfx('tap'); toggleFavorite(c.id); }} aria-pressed={fav} aria-label="Favorite" data-testid="fav-btn">
              <Icon name={fav ? 'heart-fill' : 'heart'} size={26} />
            </button>
          </header>
          <p className="cp-sci">
            <i>{c.scientific}</i>
          </p>
          <div className="cp-speak">
            {lang !== 'en' && <SpeakButton id={`${c.id}-zh`} items={[{ text: c.name.zh, lang: 'zh' }]} label={{ zh: '中文', en: 'Chinese' }} />}
            {lang !== 'zh' && <SpeakButton id={`${c.id}-en`} items={[{ text: c.name.en, lang: 'en' }]} label={{ zh: '英文', en: 'English' }} />}
            {c.sound && (
              <button type="button" className="speak-btn sound" onClick={() => { unlockAudio(); animalSound(c.sound!); }} data-testid="animal-sound">
                <Icon name="music" size={22} />
                <span>
                  <T v={{ zh: '听一听（示意声音）', en: 'Listen (illustrative)' }} inline />
                </span>
              </button>
            )}
          </div>
          <blockquote className="kid-line">
            <T v={c.kidLine} />
            <SpeakButton compact id={`${c.id}-line`} items={biItems(c.kidLine, lang)} label={{ zh: '读给我听', en: 'Read aloud' }} />
          </blockquote>
          {explain && c.behavior && ACTION_EXPLAIN[c.behavior] && (
            <p className="behavior-explain">
              <T v={ACTION_EXPLAIN[c.behavior]!} />
            </p>
          )}
          {c.behavior === 'shark-teeth' && st.teeth && <TeethCompare />}
          <ul className="quick-facts">
            <li>
              <span className="qf-k">
                <T v={{ zh: '住在', en: 'Lives at' }} inline />
              </span>
              <span className="qf-v">
                {fmtDepth(typ[0], units, pl)} – {fmtDepth(typ[1], units, pl)}
              </span>
              <span className={`zone-dot z-${zone.id}`}>
                <T v={zone.name} inline />
              </span>
            </li>
            <li>
              <span className="qf-k">
                <T v={{ zh: '体长', en: 'Size' }} inline />
              </span>
              <span className="qf-v">{sizeStr}</span>
              {c.size.note && (
                <small>
                  <T v={c.size.note} inline />
                </small>
              )}
            </li>
            <li>
              <span className="qf-k">
                <T v={{ zh: '吃什么', en: 'Eats' }} inline />
              </span>
              <span className="qf-v">
                <T v={c.diet} />
              </span>
            </li>
          </ul>
          {disc && (
            <p className="found-at">
              <Icon name="check" size={18} />
              <T v={{ zh: `在 ${fmtDepth(disc.depth, units, 'zh')} 发现`, en: `Discovered at ${fmtDepth(disc.depth, units, 'en')}` }} inline />
              {disc.photo && (
                <>
                  {' · '}
                  <Icon name="camera" size={16} />
                </>
              )}
            </p>
          )}
          <button type="button" className="more-btn" onClick={() => setMore((v) => !v)} aria-expanded={more} data-testid="learn-more">
            <T v={{ zh: '了解更多', en: 'Learn More' }} inline />
            <Icon name={more ? 'up' : 'down'} size={18} />
          </button>
          {more && (
            <div className="cp-more">
              <h3>
                <T v={{ zh: '深度', en: 'Depth' }} inline />
              </h3>
              <dl className="depth-table">
                <dt>
                  <T v={{ zh: '通常栖息深度', en: 'Typical habitat' }} inline />
                </dt>
                <dd>
                  {fmtDepth(typ[0], units, pl)} – {fmtDepth(typ[1], units, pl)}
                </dd>
                {c.depth.observed && (
                  <>
                    <dt>
                      <T v={{ zh: '观察到的范围', en: 'Observed range' }} inline />
                    </dt>
                    <dd>
                      {fmtDepth(c.depth.observed[0], units, pl)} – {fmtDepth(c.depth.observed[1], units, pl)}
                    </dd>
                  </>
                )}
                {c.depth.record && (
                  <>
                    <dt>
                      <T v={{ zh: '特殊纪录', en: 'Exceptional record' }} inline />
                    </dt>
                    <dd>
                      {fmtDepth(c.depth.record.m, units, pl)} — <T v={c.depth.record.note} />
                    </dd>
                  </>
                )}
                {c.size.maxM && (
                  <>
                    <dt>
                      <T v={{ zh: '最大记录体长', en: 'Largest recorded' }} inline />
                    </dt>
                    <dd>{fmtLength(c.size.maxM, units)}</dd>
                  </>
                )}
              </dl>
              <h3>
                <T v={{ zh: '分布', en: 'Where in the world' }} inline />
              </h3>
              <p>
                <T v={c.distribution} />
              </p>
              <h3>
                <T v={{ zh: '特别本领', en: 'Special adaptations' }} inline />
              </h3>
              <ul>
                {c.adaptations.map((a, i) => (
                  <li key={i}>
                    <T v={a} />
                  </li>
                ))}
              </ul>
              <h3>
                <T v={{ zh: '有趣的事实', en: 'Fascinating facts' }} inline />
              </h3>
              <ul>
                {c.facts.map((f, i) => (
                  <li key={i}>
                    <T v={f} />
                  </li>
                ))}
              </ul>
              {c.uncertain && (
                <p className="uncertain">
                  <Icon name="info" size={18} />
                  <T v={c.uncertain} />
                </p>
              )}
              <h3>
                <T v={{ zh: '资料来源', en: 'Sources' }} inline />
              </h3>
              <ul className="sources">
                {c.sources.map((s) => SOURCE_BY_ID[s] && (
                  <li key={s}>
                    <a href={SOURCE_BY_ID[s].url} target="_blank" rel="noopener noreferrer">
                      {SOURCE_BY_ID[s].org}
                    </a>
                  </li>
                ))}
                {photo && (
                  <li>
                    <T v={{ zh: '照片', en: 'Photo' }} inline />: <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.author}</a> · {photo.licenseUrl ? <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a> : photo.license} (Wikimedia Commons)
                  </li>
                )}
                {c.links?.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noopener noreferrer">
                      {l.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <button
            type="button"
            className="pill-btn ghost go-depth"
            onClick={() => {
              selectCreature(null);
              glideToDepth(c.displayDepth, { reduced: settingsStore.get().reducedMotion });
            }}
          >
            <Icon name="map" size={20} />
            <T v={{ zh: '去它住的地方', en: 'Visit its home' }} inline />
          </button>
        </div>
      </section>
    </div>
  );
}
