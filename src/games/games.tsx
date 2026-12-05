import { useMemo, useRef, useState, type CSSProperties } from 'react';
import { CREATURES } from '../data/creatures';
import type { Creature } from '../data/schema';
import { CreatureArt } from '../creatures/art';
import { T, useLang } from '../lib/i18n';
import { avgLength, fmtLengthRange, fmtDepth } from '../lib/units';
import { useStore } from '../lib/store';
import { settingsStore, updateSettings } from '../lib/storage';
import { animalSound, unlockAudio } from '../lib/audio';
import { Celebrate, Prompt, pick, shuffle, useRound } from './shared';
import { FoodIcon, FOOD_LABEL } from './FoodIcon';
import { Icon } from '../ui/Icon';
import { ZONES } from '../data/zones';
import { creatureZone } from '../data/creatures';

const STARS = CREATURES.filter((c) => c.star);
const distinctPlans = (pool: Creature[], n: number): Creature[] => {
  const out: Creature[] = [];
  const seen = new Set<string>();
  for (const c of shuffle(pool)) {
    const k = c.art.plan + ('variant' in c.art ? c.art.variant : '');
    if (seen.has(k)) continue;
    seen.add(k);
    out.push(c);
    if (out.length === n) break;
  }
  return out;
};

/* ---------------- 1. Find the animal ---------------- */
/** Non-overlapping positions (percent) in a jittered grid; portrait screens get more rows. */
function arenaSlots(n: number): { x: number; y: number }[] {
  const portrait = window.innerHeight > window.innerWidth;
  const cols = portrait ? 2 : 3;
  const rows = Math.ceil(Math.max(n, 6) / cols);
  const cellW = 84 / cols;
  const cellH = 78 / rows;
  return shuffle(Array.from({ length: cols * rows }, (_, k) => k))
    .slice(0, n)
    .map((k) => ({ x: 4 + (k % cols) * cellW + Math.random() * cellW * 0.3, y: 4 + Math.floor(k / cols) * cellH + Math.random() * cellH * 0.25 }));
}

export function FindAnimal() {
  const { round, verdict, next, answer, praise, n } = useRound(() => {
    const items = distinctPlans(STARS, 5);
    return { items, target: pick(items), pos: arenaSlots(items.length).map((p) => ({ ...p, d: 6 + Math.random() * 6 })) };
  });
  const [wrongId, setWrongId] = useState<string | null>(null);
  return (
    <div className="game">
      <Prompt v={{ zh: `找一找：${round.target.name.zh}在哪里？`, en: `Can you find the ${round.target.name.en}?` }} autoKey={n} />
      <div className="arena">
        {round.items.map((c, i) => (
          <button
            key={c.id}
            type="button"
            className={`arena-animal ${wrongId === c.id ? 'wiggle' : ''} ${verdict === 'right' && c.id === round.target.id ? 'winner' : ''}`}
            style={{ left: `${round.pos[i].x}%`, top: `${round.pos[i].y}%`, ['--d' as string]: `${round.pos[i].d}s` } as CSSProperties}
            onClick={() => {
              if (verdict === 'right') return;
              const ok = c.id === round.target.id;
              if (!ok) {
                setWrongId(c.id);
                setTimeout(() => setWrongId(null), 700);
              }
              answer(ok, ok ? [c] : undefined);
            }}
            data-testid={c.id === round.target.id ? 'answer-right' : 'answer-wrong'}
            aria-label={c.name.en}
          >
            <CreatureArt spec={c.art} />
            {wrongId === c.id && (
              <span className="name-pop">
                <T v={{ zh: `这是${c.name.zh}`, en: `That's a ${c.name.en}` }} inline />
              </span>
            )}
          </button>
        ))}
      </div>
      <Celebrate show={verdict === 'right'} praise={praise} onNext={next}>
        <p>
          <T v={round.target.kidLine} />
        </p>
      </Celebrate>
    </div>
  );
}

/* ---------------- 2/3. Compare two ---------------- */
function TwoChoice({ a, b, onPick, verdict, correct }: { a: Creature; b: Creature; onPick: (c: Creature) => void; verdict: string | null; correct: Creature }) {
  const [wrong, setWrong] = useState<string | null>(null);
  return (
    <div className="two-choice">
      {[a, b].map((c) => (
        <button
          key={c.id}
          type="button"
          className={`choice ${wrong === c.id ? 'wiggle' : ''} ${verdict === 'right' && c.id === correct.id ? 'winner' : ''}`}
          onClick={() => {
            if (verdict === 'right') return;
            if (c.id !== correct.id) {
              setWrong(c.id);
              setTimeout(() => setWrong(null), 700);
            }
            onPick(c);
          }}
          data-testid={c.id === correct.id ? 'answer-right' : 'answer-wrong'}
        >
          <span className="choice-art">
            <CreatureArt spec={c.art} />
          </span>
          <span className="choice-name">
            <T v={c.name} />
          </span>
        </button>
      ))}
    </div>
  );
}

export function WhoIsBigger() {
  const units = useStore(settingsStore, (s) => s.units);
  const { round, verdict, next, answer, praise, n } = useRound(() => {
    for (;;) {
      const [a, b] = shuffle(CREATURES.filter((c) => c.star || Math.random() < 0.3)).slice(0, 2);
      const la = avgLength(a.size.lengthM);
      const lb = avgLength(b.size.lengthM);
      if (Math.max(la, lb) / Math.min(la, lb) >= 2.5) return { a, b, big: la > lb ? a : b };
    }
  });
  const la = avgLength(round.a.size.lengthM);
  const lb = avgLength(round.b.size.lengthM);
  const max = Math.max(la, lb);
  return (
    <div className="game">
      <Prompt v={{ zh: '谁更大？', en: 'Who is bigger?' }} autoKey={n} />
      <TwoChoice a={round.a} b={round.b} verdict={verdict} correct={round.big} onPick={(c) => answer(c.id === round.big.id, [round.a, round.b])} />
      <Celebrate show={verdict === 'right'} praise={praise} onNext={next}>
        <div className="scale-bars">
          {[round.a, round.b].map((c) => (
            <div key={c.id} className="scale-bar">
              <span className="bar" style={{ width: `${Math.max(1.5, (avgLength(c.size.lengthM) / max) * 100)}%` }} />
              <span>
                <T v={c.name} inline /> · {fmtLengthRange(c.size.lengthM, units)}
              </span>
            </div>
          ))}
          <small>
            <T v={{ zh: '长度按真实比例', en: 'Lengths drawn to scale' }} inline />
          </small>
        </div>
      </Celebrate>
    </div>
  );
}

export function WhoLivesDeeper() {
  const units = useStore(settingsStore, (s) => s.units);
  const lang = useLang();
  const { round, verdict, next, answer, praise, n } = useRound(() => {
    for (;;) {
      const [a, b] = shuffle(CREATURES).slice(0, 2);
      if (a.depth.typical[1] < b.depth.typical[0] || b.depth.typical[1] < a.depth.typical[0]) return { a, b, deep: a.depth.typical[0] > b.depth.typical[0] ? a : b };
    }
  });
  const maxD = Math.max(round.a.depth.typical[1], round.b.depth.typical[1]);
  return (
    <div className="game">
      <Prompt v={{ zh: '谁住得更深？', en: 'Who lives deeper?' }} autoKey={n} />
      <TwoChoice a={round.a} b={round.b} verdict={verdict} correct={round.deep} onPick={(c) => answer(c.id === round.deep.id, [round.a, round.b])} />
      <Celebrate show={verdict === 'right'} praise={praise} onNext={next}>
        <div className="depth-bars">
          {[round.a, round.b].map((c) => (
            <div key={c.id} className="depth-col">
              <div className="depth-track">
                <span style={{ top: `${(c.depth.typical[0] / maxD) * 100}%`, height: `${Math.max(3, ((c.depth.typical[1] - c.depth.typical[0]) / maxD) * 100)}%` }} />
              </div>
              <small>
                <T v={c.name} inline />
                <br />
                {fmtDepth(c.depth.typical[0], units, lang === 'en' ? 'en' : 'zh')}–{fmtDepth(c.depth.typical[1], units, lang === 'en' ? 'en' : 'zh')}
              </small>
            </div>
          ))}
        </div>
      </Celebrate>
    </div>
  );
}

/* ---------------- 4. Ocean sounds ---------------- */
const SOUNDERS = CREATURES.filter((c) => c.sound);
export function OceanSounds() {
  const sound = useStore(settingsStore, (s) => s.sound);
  const { round, verdict, next, answer, praise, n } = useRound(() => {
    const seen = new Set<string>();
    const opts: Creature[] = [];
    for (const c of shuffle(SOUNDERS)) {
      if (seen.has(c.sound!)) continue;
      seen.add(c.sound!);
      opts.push(c);
      if (opts.length === 3) break;
    }
    return { opts, target: pick(opts) };
  });
  const [wrong, setWrong] = useState<string | null>(null);
  return (
    <div className="game">
      <Prompt v={{ zh: '听一听，这是谁的声音？', en: 'Listen! Whose sound is this?' }} autoKey={n} />
      {!sound ? (
        <button type="button" className="pill-btn primary big-play" onClick={() => { updateSettings({ sound: true }); setTimeout(unlockAudio, 20); }} data-testid="sound-on">
          <Icon name="speaker" />
          <T v={{ zh: '打开声音', en: 'Turn sound on' }} />
        </button>
      ) : (
        <button type="button" className="big-play-btn" onClick={() => { unlockAudio(); animalSound(round.target.sound!); }} data-testid="play-sound" aria-label="Play sound">
          <Icon name="play" size={40} />
        </button>
      )}
      <p className="hint center">
        <T v={{ zh: '这些是合成的示意声音，不是真实录音。', en: 'These are synthesized illustrative sounds, not real recordings.' }} />
      </p>
      <div className="three-choice">
        {round.opts.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`choice small ${wrong === c.id ? 'wiggle' : ''} ${verdict === 'right' && c.id === round.target.id ? 'winner' : ''}`}
            onClick={() => {
              if (verdict === 'right') return;
              const ok = c.id === round.target.id;
              if (!ok) {
                setWrong(c.id);
                setTimeout(() => setWrong(null), 700);
              }
              answer(ok, ok ? [c] : undefined);
            }}
            data-testid={c.id === round.target.id ? 'answer-right' : 'answer-wrong'}
          >
            <span className="choice-art">
              <CreatureArt spec={c.art} />
            </span>
            <span className="choice-name">
              <T v={c.name} />
            </span>
          </button>
        ))}
      </div>
      <Celebrate show={verdict === 'right'} praise={praise} onNext={next} />
    </div>
  );
}

/* ---------------- 5. Hide and seek with a flashlight ---------------- */
const DEEP = CREATURES.filter((c) => c.displayDepth >= 500);
export function HideAndSeek() {
  const { round, verdict, next, answer, praise, n } = useRound(() => {
    const items = distinctPlans(DEEP, 6);
    return { items, target: pick(items), pos: shuffle([0, 1, 2, 3, 4, 5]).map((k) => ({ x: 6 + (k % 3) * 31 + Math.random() * 8, y: 8 + Math.floor(k / 3) * 46 + Math.random() * 8 })) };
  });
  const ref = useRef<HTMLDivElement>(null);
  const [light, setLight] = useState({ x: 50, y: 50 });
  const move = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    setLight({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };
  return (
    <div className="game">
      <Prompt v={{ zh: `用手电筒找到${round.target.name.zh}！`, en: `Use your flashlight to find the ${round.target.name.en}!` }} autoKey={n} />
      <div ref={ref} className="arena dark" onPointerMove={move} onPointerDown={move} style={{ ['--lx' as string]: `${light.x}%`, ['--ly' as string]: `${light.y}%` } as CSSProperties}>
        {round.items.map((c, i) => (
          <button
            key={c.id}
            type="button"
            className={`arena-animal still ${verdict === 'right' && c.id === round.target.id ? 'winner' : ''}`}
            style={{ left: `${round.pos[i].x}%`, top: `${round.pos[i].y}%` }}
            onClick={() => verdict !== 'right' && answer(c.id === round.target.id, c.id === round.target.id ? [c] : undefined)}
            data-testid={c.id === round.target.id ? 'answer-right' : 'answer-wrong'}
            aria-label={c.name.en}
          >
            <CreatureArt spec={c.art} />
          </button>
        ))}
        <div className="arena-dark-mask" aria-hidden="true" />
      </div>
      <Celebrate show={verdict === 'right'} praise={praise} onNext={next}>
        <p>
          <T v={round.target.kidLine} />
        </p>
      </Celebrate>
    </div>
  );
}

/* ---------------- 6. Feed the ocean animals ---------------- */
const EATERS = CREATURES.filter((c) => c.foods && c.foods.length >= 3);
export function FeedAnimals() {
  const { round, verdict, next, answer, praise, n } = useRound(() => {
    const c = pick(EATERS);
    return { c, opts: shuffle(c.foods!.slice(0, 3)) };
  });
  const [wrong, setWrong] = useState<string | null>(null);
  const correct = round.c.foods![0];
  return (
    <div className="game">
      <Prompt v={{ zh: `${round.c.name.zh}吃什么？`, en: `What does the ${round.c.name.en} eat?` }} autoKey={n} />
      <div className={`feed-animal ${verdict === 'right' ? 'happy' : ''}`}>
        <CreatureArt spec={round.c.art} />
      </div>
      <div className="three-choice">
        {round.opts.map((f) => (
          <button
            key={f}
            type="button"
            className={`choice small food ${wrong === f ? 'wiggle' : ''} ${verdict === 'right' && f === correct ? 'winner' : ''}`}
            onClick={() => {
              if (verdict === 'right') return;
              if (f !== correct) {
                setWrong(f);
                setTimeout(() => setWrong(null), 700);
              }
              answer(f === correct, f === correct ? [round.c] : undefined);
            }}
            data-testid={f === correct ? 'answer-right' : 'answer-wrong'}
          >
            <FoodIcon id={f} />
            <span className="choice-name">
              <T v={FOOD_LABEL[f]} />
            </span>
          </button>
        ))}
      </div>
      <Celebrate show={verdict === 'right'} praise={praise} onNext={next}>
        <p>
          <T v={round.c.diet} />
        </p>
      </Celebrate>
    </div>
  );
}

/* ---------------- 7. Mystery creature ---------------- */
export function MysteryCreature() {
  const units = useStore(settingsStore, (s) => s.units);
  const { round, verdict, next, answer, praise, n } = useRound(() => {
    const opts = distinctPlans(STARS, 3);
    return { opts, target: pick(opts) };
  });
  const [clues, setClues] = useState(1);
  const t = round.target;
  const zone = ZONES.find((z) => z.id === creatureZone(t))!;
  const clueList = useMemo(
    () => [
      { zh: `我住在${zone.name.zh}。`, en: `I live in the ${zone.name.en}.` },
      { zh: `我大约 ${fmtLengthRange(t.size.lengthM, units)} 长。`, en: `I am about ${fmtLengthRange(t.size.lengthM, units)} long.` },
      t.kidLine,
    ],
    [t, zone, units],
  );
  const [wrong, setWrong] = useState<string | null>(null);
  return (
    <div className="game">
      <Prompt v={{ zh: '我是谁？听听线索！', en: 'Who am I? Listen to the clues!' }} autoKey={n} />
      <div className={`mystery-stage reveal-${verdict === 'right' ? 3 : clues}`}>
        <CreatureArt spec={t.art} silhouette={verdict !== 'right'} />
      </div>
      <ol className="clues">
        {clueList.slice(0, clues).map((c, i) => (
          <li key={i}>
            <T v={c} />
          </li>
        ))}
      </ol>
      {clues < 3 && verdict !== 'right' && (
        <button type="button" className="pill-btn" onClick={() => setClues((k) => k + 1)} data-testid="more-clue">
          <Icon name="sparkle" />
          <T v={{ zh: '再给一个线索', en: 'Another clue' }} />
        </button>
      )}
      <div className="three-choice">
        {round.opts.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`choice small text ${wrong === c.id ? 'wiggle' : ''} ${verdict === 'right' && c.id === t.id ? 'winner' : ''}`}
            onClick={() => {
              if (verdict === 'right') return;
              if (c.id !== t.id) {
                setWrong(c.id);
                setTimeout(() => setWrong(null), 700);
              }
              answer(c.id === t.id, c.id === t.id ? [c] : undefined);
            }}
            data-testid={c.id === t.id ? 'answer-right' : 'answer-wrong'}
          >
            <span className="choice-name">
              <T v={c.name} />
            </span>
          </button>
        ))}
      </div>
      <Celebrate
        show={verdict === 'right'}
        praise={praise}
        onNext={() => {
          setClues(1);
          next();
        }}
      />
    </div>
  );
}
