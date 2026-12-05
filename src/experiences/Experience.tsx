import { useEffect, useMemo, useState } from 'react';
import { Modal } from '../ui/Modal';
import { closeSheet, openSheet } from '../lib/ui';
import { T, useLang } from '../lib/i18n';
import type { ExperienceId } from '../data/discoveries';
import type { Bi } from '../data/schema';
import { COLOR_PENETRATION_M, pressureAtm } from '../lib/physics';
import { useStore } from '../lib/store';
import { settingsStore } from '../lib/storage';
import { fmtDepth, fmtLength, avgLength } from '../lib/units';
import { CREATURE_BY_ID } from '../data/creatures';
import { CreatureArt } from '../creatures/art';
import { Icon } from '../ui/Icon';
import { LandmarkIcon } from '../scene/LandmarkIcon';

const TITLES: Record<ExperienceId, Bi> = {
  'light-lab': { zh: '颜色消失实验', en: 'Disappearing Colors' },
  'pressure-lab': { zh: '水压实验', en: 'Pressure Lab' },
  'glow-lab': { zh: '发光实验室', en: 'Glow Lab' },
  vent: { zh: '热液喷口生态', en: 'Hydrothermal Vent Life' },
  'whale-fall': { zh: '鲸落的故事', en: 'The Story of a Whale Fall' },
  everest: { zh: '珠穆朗玛峰 vs 海沟', en: 'Everest vs. the Trench' },
  'size-compare': { zh: '比比谁大', en: 'Size Comparison' },
};

const LABS: ExperienceId[] = ['light-lab', 'pressure-lab', 'glow-lab', 'vent', 'whale-fall', 'everest', 'size-compare'];

function Tag({ sim }: { sim: boolean }) {
  return (
    <span className={`tag ${sim ? 'sim' : 'real'}`}>
      <T v={sim ? { zh: '简化模拟', en: 'Simplified simulation' } : { zh: '真实比例 / 真实数据', en: 'Real data, to scale' }} inline />
    </span>
  );
}

export default function Experience({ id }: { id: ExperienceId }) {
  return (
    <Modal title={TITLES[id]} onClose={closeSheet} onBack={() => openSheet({ kind: 'menu' })} wide testid={`exp-${id}`}>
      <div className="lab-tabs" role="tablist">
        {LABS.map((l) => (
          <button key={l} type="button" role="tab" aria-selected={l === id} className={`chip small ${l === id ? 'on' : ''}`} onClick={() => openSheet({ kind: 'experience', id: l })}>
            <T v={TITLES[l]} inline />
          </button>
        ))}
      </div>
      {id === 'light-lab' && <LightLab />}
      {id === 'pressure-lab' && <PressureLab />}
      {id === 'glow-lab' && <GlowLab />}
      {id === 'vent' && <VentLab />}
      {id === 'whale-fall' && <WhaleFallLab />}
      {id === 'everest' && <EverestLab />}
      {id === 'size-compare' && <SizeCompare />}
    </Modal>
  );
}

/* ---------------- Light lab ---------------- */
function LightLab() {
  const [d, setD] = useState(0);
  const units = useStore(settingsStore, (s) => s.units);
  const lang = useLang();
  const colors: { k: keyof typeof COLOR_PENETRATION_M; hex: string; name: Bi }[] = [
    { k: 'red', hex: '#ff3b30', name: { zh: '红', en: 'Red' } },
    { k: 'orange', hex: '#ff9500', name: { zh: '橙', en: 'Orange' } },
    { k: 'yellow', hex: '#ffd60a', name: { zh: '黄', en: 'Yellow' } },
    { k: 'green', hex: '#34c759', name: { zh: '绿', en: 'Green' } },
    { k: 'blue', hex: '#0a84ff', name: { zh: '蓝', en: 'Blue' } },
    { k: 'violet', hex: '#bf5af2', name: { zh: '紫', en: 'Violet' } },
  ];
  // Visible strength ~ exp(-depth / (penetration/3)); ~5% left at penetration depth.
  const strength = (k: keyof typeof COLOR_PENETRATION_M) => Math.exp((-3 * d) / COLOR_PENETRATION_M[k]);
  const water = `rgb(${Math.round(70 * Math.exp(-d / 80))},${Math.round(180 * Math.exp(-d / 140) + 10)},${Math.round(220 * Math.exp(-d / 400) + 20)})`;
  return (
    <div className="lab">
      <Tag sim />
      <p className="lead">
        <T v={{ zh: '拖动滑块往下潜，看看哪个颜色最先消失！', en: 'Slide to dive deeper and watch which color disappears first!' }} />
      </p>
      <div className="light-tank" style={{ background: water }}>
        {colors.map((c) => (
          <div key={c.k} className="light-swatch">
            <span style={{ background: c.hex, opacity: Math.max(0.04, strength(c.k)), boxShadow: `0 0 ${20 * strength(c.k)}px ${c.hex}` }} />
            <small>
              <T v={c.name} inline />
            </small>
          </div>
        ))}
        <div className="tank-depth">{fmtDepth(d, units, lang === 'en' ? 'en' : 'zh')}</div>
      </div>
      <input className="big-range" type="range" min={0} max={250} step={1} value={d} onChange={(e) => setD(+e.target.value)} aria-label="Depth" data-testid="light-slider" />
      <p className="hint">
        <T v={{ zh: '清澈海水里的大致情况：红光在约10–20米内大量消失，蓝光能到达约200米。实际深度取决于海水清澈程度。', en: 'Approximate for clear ocean water: red light fades within ~10–20 m, blue reaches ~200 m. Real depths depend on water clarity.' }} />
      </p>
    </div>
  );
}

/* ---------------- Pressure lab ---------------- */
function PressureLab() {
  const [d, setD] = useState(0);
  const units = useStore(settingsStore, (s) => s.units);
  const lang = useLang();
  const p = pressureAtm(d);
  // Boyle's law for an ideal gas balloon at constant temperature: V ∝ 1/P.
  const vol = 1 / p;
  const r = 60 * Math.cbrt(vol);
  return (
    <div className="lab">
      <Tag sim />
      <p className="lead">
        <T v={{ zh: '把一个装满空气的气球带下去，会发生什么？', en: 'What happens to a balloon full of air as we take it down?' }} />
      </p>
      <div className="pressure-stage">
        <svg viewBox="0 0 300 200" className="pressure-svg" aria-hidden="true">
          <defs>
            <radialGradient id="balloonG" cx="0.35" cy="0.3">
              <stop offset="0" stopColor="#ffb3c0" />
              <stop offset="1" stopColor="#ff4f6d" />
            </radialGradient>
          </defs>
          <ellipse cx="100" cy={100} rx={r} ry={r * 1.15} fill="url(#balloonG)" />
          <path d={`M100,${100 + r * 1.15} l-4,6 h8z`} fill="#ff4f6d" />
          <g transform="translate(210,100)">
            <path d="M-26,-34 L26,-34 L18,34 L-18,34Z" fill="#f4efe6" stroke="#b9ae9b" strokeWidth="2" />
            <text x="0" y="5" textAnchor="middle" fontSize="11" fill="#7b6f5b" fontWeight="700">
              {lang === 'en' ? 'water' : '水'}
            </text>
          </g>
        </svg>
        <div className="pressure-readout">
          <strong>{fmtDepth(d, units, lang === 'en' ? 'en' : 'zh')}</strong>
          <span>≈ {p < 10 ? p.toFixed(1) : Math.round(p).toLocaleString()} atm</span>
          <span>
            <T v={{ zh: `气球大小：${Math.round(vol * 100)}%`, en: `Balloon volume: ${vol >= 0.01 ? Math.round(vol * 100) : '<1'}%` }} inline />
          </span>
        </div>
      </div>
      <input className="big-range" type="range" min={0} max={10935} step={5} value={d} onChange={(e) => setD(+e.target.value)} aria-label="Depth" />
      <p className="hint">
        <T v={{ zh: '简化模拟：用玻意耳定律（体积与压力成反比），忽略温度变化和气球的弹力。装着水的杯子形状不变，因为水几乎不能被压缩——这就是深海动物不怕压的原因之一。', en: "Simplified: uses Boyle's law (volume inversely proportional to pressure), ignoring temperature and the balloon's own stretch. The cup of water keeps its shape because water barely compresses, one reason deep-sea animals are not crushed." }} />
      </p>
    </div>
  );
}

/* ---------------- Glow lab ---------------- */
function GlowLab() {
  const [mode, setMode] = useState<'lure' | 'counter' | 'alarm'>('lure');
  const angler = CREATURE_BY_ID['humpback-anglerfish'];
  const hatchet = CREATURE_BY_ID['hatchetfish'];
  const atolla = CREATURE_BY_ID['atolla-jelly'];
  const show = mode === 'lure' ? angler : mode === 'counter' ? hatchet : atolla;
  const text: Record<typeof mode, Bi> = {
    lure: { zh: '引诱：鮟鱇鱼用发光的"小灯"吸引好奇的小动物。', en: 'Luring: an anglerfish uses its glowing lure to attract curious prey.' },
    counter: { zh: '隐身：斧头鱼肚子发出微光，和上方微弱的光融为一体，从下面看就看不到它的影子。', en: 'Hiding: a hatchetfish glows softly on its belly to match faint light from above, so its shadow disappears from below.' },
    alarm: { zh: '报警：被抓住时，阿托拉水母会闪出一圈蓝光，像防盗铃一样，可能会引来更大的动物吓跑捕食者。', en: 'Alarm: when grabbed, an Atolla jelly flashes a ring of blue light like a burglar alarm, possibly attracting bigger animals that scare the predator away.' },
  };
  return (
    <div className="lab">
      <Tag sim={false} />
      <div className="chips">
        {(['lure', 'counter', 'alarm'] as const).map((m) => (
          <button key={m} type="button" className={`chip ${mode === m ? 'on' : ''}`} onClick={() => setMode(m)}>
            <T v={m === 'lure' ? { zh: '引诱', en: 'Lure' } : m === 'counter' ? { zh: '隐身', en: 'Hide' } : { zh: '报警', en: 'Alarm' }} inline />
          </button>
        ))}
      </div>
      <div className="glow-stage">{show && <CreatureArt spec={show.art} state={{ lureOn: true, flash: mode === 'alarm' }} className={`glow-demo ${mode}`} />}</div>
      <p className="lead">
        <T v={text[mode]} />
      </p>
    </div>
  );
}

/* ---------------- Vent ecosystem ---------------- */
function VentLab() {
  const [step, setStep] = useState(0);
  const steps: Bi[] = [
    { zh: '1. 海水渗进海底的裂缝，被岩浆加热。', en: '1. Seawater seeps into cracks in the seafloor and is heated by magma.' },
    { zh: '2. 热水溶解了岩石里的矿物，从"黑烟囱"里喷出来。喷口的水可以超过300°C！', en: '2. The hot water dissolves minerals and gushes out of "black smokers". Vent water can exceed 300 °C!' },
    { zh: '3. 细菌利用水里的硫化氢制造食物，这叫"化能合成"——不需要阳光！', en: '3. Bacteria use hydrogen sulfide in the water to make food. This is chemosynthesis, and it needs no sunlight!' },
    { zh: '4. 巨型管虫、雪人蟹、喷口虾都靠这些细菌生活，形成一个热闹的社区。', en: '4. Giant tube worms, yeti crabs and vent shrimp all depend on these bacteria, forming a busy community.' },
  ];
  const tube = CREATURE_BY_ID['giant-tube-worm'];
  const yeti = CREATURE_BY_ID['yeti-crab'];
  return (
    <div className="lab">
      <Tag sim />
      <div className={`vent-stage step-${step}`}>
        <svg viewBox="0 0 400 220" aria-hidden="true" className="vent-svg">
          <path d="M0,220 L0,180 Q100,166 200,176 T400,178 L400,220Z" fill="#2a2026" />
          <path className="seep" d="M40,200 q40,-6 80,4 t80,0" stroke="#4fa3ff" strokeWidth="3" fill="none" strokeDasharray="6 6" opacity={step >= 0 ? 0.8 : 0} />
          <path d="M180,180 L190,90 L210,90 L220,180Z" fill="#3b2b30" stroke="#5a4045" strokeWidth="2" />
          {step >= 1 && (
            <g className="smoke">
              {[0, 1, 2, 3].map((k) => (
                <circle key={k} cx={200 + (k % 2 ? 6 : -6)} cy={74 - k * 18} r={10 + k * 5} fill="#151216" opacity={0.85 - k * 0.15} />
              ))}
            </g>
          )}
          {step >= 2 &&
            Array.from({ length: 30 }, (_, i) => <circle key={i} cx={150 + ((i * 37) % 110)} cy={170 - ((i * 23) % 30)} r="2" fill="#ffd07a" className="ph-dot" />)}
        </svg>
        {step >= 3 && tube && (
          <div className="vent-animal a1">
            <CreatureArt spec={tube.art} />
          </div>
        )}
        {step >= 3 && yeti && (
          <div className="vent-animal a2">
            <CreatureArt spec={yeti.art} />
          </div>
        )}
      </div>
      <p className="lead">
        <T v={steps[step]} />
      </p>
      <div className="step-nav">
        <button type="button" className="pill-btn ghost" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
          <Icon name="back" />
        </button>
        <span>{step + 1} / {steps.length}</span>
        <button type="button" className="pill-btn" disabled={step === steps.length - 1} onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))} data-testid="step-next">
          <Icon name="next" />
        </button>
      </div>
    </div>
  );
}

/* ---------------- Whale fall timeline ---------------- */
function WhaleFallLab() {
  const [t, setT] = useState(0);
  const stages: { at: number; title: Bi; text: Bi }[] = [
    { at: 0, title: { zh: '大餐时间', en: 'The big feast' }, text: { zh: '头几个月到一两年：盲鳗、睡鲨、螃蟹等食腐动物赶来吃软组织。', en: 'First months to a year or two: scavengers like hagfish, sleeper sharks and crabs eat the soft tissue.' } },
    { at: 1, title: { zh: '小动物的乐园', en: 'Small-animal paradise' }, text: { zh: '之后几年：成千上万的小虫子、蜗牛和甲壳动物住在骨头和周围的泥里。', en: 'Next few years: thousands of worms, snails and crustaceans live on the bones and nearby mud.' } },
    { at: 2, title: { zh: '细菌接班', en: 'The bacteria take over' }, text: { zh: '数十年：细菌分解骨头里的油脂，产生化学物质，养活一个类似热液喷口的社区。还有一种叫"食骨蠕虫"的动物专门住在骨头里！', en: 'Decades: bacteria break down fats in the bones, producing chemicals that feed a vent-like community. Bone-eating "Osedax" worms live inside the bones!' } },
  ];
  const s = stages[t];
  return (
    <div className="lab">
      <Tag sim />
      <div className={`whale-stage stage-${t}`}>
        <svg viewBox="0 0 400 160" aria-hidden="true">
          <path d="M0,160 L0,124 Q100,110 200,118 T400,120 L400,160Z" fill="#0d1420" />
          {t === 0 && <path d="M60,112 C80,80 260,78 330,100 L360,90 L356,112 Z" fill="#5b6b7d" opacity="0.9" />}
          <g fill="#d9d2c0" opacity={t === 0 ? 0.3 : 0.95}>
            <path d="M60,112 q30,-24 66,-8 q-28,4 -66,8z" />
            {Array.from({ length: 14 }, (_, i) => (
              <g key={i}>
                <rect x={128 + i * 15} y={106} width="8" height="7" rx="2" />
                {i < 9 && <path d={`M${132 + i * 15},107 q-6,-22 4,-34`} stroke="#cfc6b2" strokeWidth="3" fill="none" />}
              </g>
            ))}
          </g>
          {t >= 1 && Array.from({ length: 40 }, (_, i) => <circle key={i} cx={110 + ((i * 41) % 230)} cy={112 - ((i * 17) % 34)} r="1.8" fill={t === 2 ? '#ffd07a' : '#ff8a8a'} />)}
          {t === 0 && Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${90 + i * 50},${70 - (i % 2) * 14} q12,-6 24,0 q-12,6 -24,0z`} fill="#8a7aa0" opacity="0.8" />)}
        </svg>
      </div>
      <h3 className="lab-h">
        <T v={s.title} inline />
      </h3>
      <p className="lead">
        <T v={s.text} />
      </p>
      <input className="big-range" type="range" min={0} max={2} step={1} value={t} onChange={(e) => setT(+e.target.value)} aria-label="Time" />
      <div className="range-labels">
        <span><T v={{ zh: '几个月', en: 'Months' }} inline /></span>
        <span><T v={{ zh: '几年', en: 'Years' }} inline /></span>
        <span><T v={{ zh: '几十年', en: 'Decades' }} inline /></span>
      </div>
    </div>
  );
}

/* ---------------- Everest vs trench (linear, to scale) ---------------- */
function EverestLab() {
  const units = useStore(settingsStore, (s) => s.units);
  const lang = useLang();
  const pl = lang === 'en' ? 'en' : 'zh';
  const H = 340;
  const total = 10935;
  const k = H / total;
  const markers = [
    { d: 3800, label: { zh: '泰坦尼克号', en: 'Titanic' } },
    { d: 3700, label: { zh: '平均海深', en: 'Average depth' } },
    { d: 828, label: { zh: '哈利法塔', en: 'Burj Khalifa' } },
  ];
  return (
    <div className="lab">
      <Tag sim={false} />
      <p className="lead">
        <T v={{ zh: '如果把世界最高的山放进最深的海沟……', en: "If we put the world's tallest mountain into the deepest trench…" }} />
      </p>
      <svg viewBox={`0 0 360 ${H + 40}`} className="everest-svg" role="img" aria-label="Everest compared with Challenger Deep, to scale">
        <defs>
          <linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3fc6e0" />
            <stop offset="0.2" stopColor="#1062a8" />
            <stop offset="1" stopColor="#030914" />
          </linearGradient>
        </defs>
        <rect x="0" y="20" width="360" height={H} fill="url(#seaG)" />
        <path d={`M0,20 Q90,14 180,20 T360,20`} stroke="#bfefff" strokeWidth="2" fill="none" />
        <text x="8" y="14" fontSize="11" fill="#bfefff" fontWeight="700">{lang === 'en' ? 'Sea surface 0 m' : '海面 0 米'}</text>
        <path d={`M200,${20 + H} L250,${20 + H - 8849 * k} L300,${20 + H}Z`} fill="#8b8f98" stroke="#d8dbe0" strokeWidth="1.5" />
        <path d={`M240,${20 + H - 8849 * k + 22} L250,${20 + H - 8849 * k} L262,${20 + H - 8849 * k + 26}Z`} fill="#fff" />
        <line x1="180" y1={20 + H - 8849 * k} x2="320" y2={20 + H - 8849 * k} stroke="#fff" strokeDasharray="4 4" opacity="0.7" />
        <text x="196" y={20 + H - 8849 * k - 6} fontSize="11" fill="#fff" fontWeight="700">{lang === 'en' ? 'Everest peak' : '珠峰山顶'} · {fmtDepth(total - 8849, units, pl)} {lang === 'en' ? 'below surface' : '水下'}</text>
        {markers.map((m) => (
          <g key={m.d}>
            <line x1="20" y1={20 + m.d * k} x2="150" y2={20 + m.d * k} stroke="#ffe2a0" strokeDasharray="3 3" opacity="0.6" />
            <text x="22" y={20 + m.d * k - 3} fontSize="10" fill="#ffe2a0">{lang === 'en' ? m.label.en : m.label.zh} {fmtDepth(m.d, units, pl)}</text>
          </g>
        ))}
        <rect x="0" y={20 + H} width="360" height="20" fill="#1a1a1e" />
        <text x="8" y={20 + H + 14} fontSize="11" fill="#ffd3a8" fontWeight="700">{lang === 'en' ? 'Challenger Deep' : '挑战者深渊'} ≈ {fmtDepth(total, units, pl)}</text>
      </svg>
      <p className="hint">
        <T v={{ zh: '按真实比例绘制。珠峰高约8,849米；挑战者深渊约10,935米深（不同测量略有差别）。即使放进去，山顶还在水下大约2,000米！', en: 'Drawn to scale. Everest is about 8,849 m tall; Challenger Deep is about 10,935 m deep (measurements vary slightly). Even then, the peak would be about 2,000 m underwater!' }} />
      </p>
      <div className="mini-landmarks">
        <LandmarkIcon kind="everest" size={40} />
        <LandmarkIcon kind="flag" size={40} />
      </div>
    </div>
  );
}

/* ---------------- Size comparison (true relative scale) ---------------- */
const COMPARE_IDS = ['blue-whale', 'whale-shark', 'giant-squid', 'great-white-shark', 'bottlenose-dolphin', 'giant-isopod', 'antarctic-krill', 'copepod', 'ocean-sunfish', 'manta-ray', 'sperm-whale', 'giant-pacific-octopus'];
function SizeCompare() {
  const units = useStore(settingsStore, (s) => s.units);
  const options = useMemo(() => COMPARE_IDS.map((id) => CREATURE_BY_ID[id]).filter(Boolean), []);
  const [sel, setSel] = useState<string[]>(['blue-whale', 'great-white-shark', 'bottlenose-dolphin']);
  const [W, setW] = useState(800);
  useEffect(() => {
    const f = () => setW(Math.min(900, window.innerWidth - 80));
    f();
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  const items = [{ id: 'human', name: { zh: '一个大人', en: 'An adult human' }, len: 1.7 }, ...sel.map((id) => ({ id, name: CREATURE_BY_ID[id].name, len: avgLength(CREATURE_BY_ID[id].size.lengthM) }))];
  const max = Math.max(...items.map((i) => i.len));
  const pxPerM = (W - 40) / max;
  return (
    <div className="lab">
      <Tag sim={false} />
      <p className="lead">
        <T v={{ zh: '选几种动物，和一个大人比一比（按真实比例）。', en: 'Pick animals to compare with an adult human (true relative scale).' }} />
      </p>
      <div className="chips">
        {options.map((c) => (
          <button key={c.id} type="button" className={`chip small ${sel.includes(c.id) ? 'on' : ''}`} onClick={() => setSel((s) => (s.includes(c.id) ? s.filter((x) => x !== c.id) : [...s, c.id].slice(-5)))}>
            <T v={c.name} inline />
          </button>
        ))}
      </div>
      <div className="size-rows">
        {items.map((it) => {
          const w = Math.max(2, it.len * pxPerM);
          const c = it.id === 'human' ? null : CREATURE_BY_ID[it.id];
          return (
            <div key={it.id} className="size-row">
              <div className="size-fig" style={{ width: w }}>
                {c ? (
                  <CreatureArt spec={c.art} />
                ) : (
                  <svg viewBox="0 0 20 60" preserveAspectRatio="xMidYMid meet" style={{ width: '100%', height: '100%' }} aria-hidden="true">
                    <circle cx="10" cy="7" r="5" fill="#ffd9b8" />
                    <path d="M4,14 h12 l2,22 h-4 l-1,22 h-3 l-0.5,-16 l-0.5,16 h-3 l-1,-22 h-4z" fill="#ffd9b8" />
                  </svg>
                )}
              </div>
              <span className="size-label">
                <T v={it.name} inline /> · {fmtLength(it.len, units)}
              </span>
            </div>
          );
        })}
      </div>
      <p className="hint">
        <T v={{ zh: '每种动物按典型成年体长缩放（人按身高）。浮游生物太小了，几乎看不见！', en: 'Each animal is scaled by typical adult length (the human by height). Plankton is so small it is nearly invisible!' }} />
      </p>
    </div>
  );
}
