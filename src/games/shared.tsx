import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { T, useLang } from '../lib/i18n';
import type { Bi, Creature } from '../data/schema';
import { speak } from '../lib/speech';
import { settingsStore } from '../lib/storage';
import { sfx } from '../lib/audio';
import { recordGameWin, discover } from '../lib/progress';
import { SpeakButton, biItems } from '../ui/Speak';
import { Icon } from '../ui/Icon';

export const shuffle = <X,>(arr: X[]): X[] => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const pick = <X,>(arr: X[]): X => arr[Math.floor(Math.random() * arr.length)];

const PRAISE: Bi[] = [
  { zh: '太棒了！', en: 'Great job!' },
  { zh: '你真厉害！', en: 'You got it!' },
  { zh: '答对啦！', en: 'That is right!' },
  { zh: '好眼力！', en: 'Sharp eyes!' },
];
const RETRY: Bi = { zh: '再试一次吧！', en: 'Try again!' };

/** Speak if sound is on (games are always started by a tap, so this is allowed). */
export function say(v: Bi) {
  const s = settingsStore.get();
  if (!s.sound) return;
  speak(biItems(v, s.lang), 'game');
}

export type Verdict = null | 'right' | 'wrong';

export function useRound<R>(make: () => R) {
  const [round, setRound] = useState<R>(make);
  const [verdict, setVerdict] = useState<Verdict>(null);
  const [n, setN] = useState(0);
  const praise = useMemo(() => pick(PRAISE), [n]);
  const next = () => {
    setRound(make());
    setVerdict(null);
    setN((x) => x + 1);
  };
  const answer = (ok: boolean, learned?: Creature[]) => {
    if (ok) {
      sfx('success');
      setVerdict('right');
      recordGameWin();
      learned?.forEach((c) => discover(c.id, c.displayDepth));
      say(praise);
    } else {
      sfx('soft');
      setVerdict('wrong');
      say(RETRY);
      setTimeout(() => setVerdict((v) => (v === 'wrong' ? null : v)), 1100);
    }
  };
  return { round, verdict, next, answer, praise, n };
}

/** Header with spoken instruction. */
export function Prompt({ v, autoKey }: { v: Bi; autoKey: string | number }) {
  const lang = useLang();
  useEffect(() => {
    say(v);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoKey]);
  return (
    <div className="game-prompt">
      <p>
        <T v={v} />
      </p>
      <SpeakButton compact id="game-prompt" items={biItems(v, lang)} label={{ zh: '再听一遍', en: 'Hear it again' }} />
    </div>
  );
}

export function Celebrate({ show, praise, onNext, children }: { show: boolean; praise: Bi; onNext: () => void; children?: ReactNode }) {
  if (!show) return null;
  return (
    <div className="celebrate" role="status">
      <div className="bubbles-burst" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} style={{ ['--i' as string]: i }} />
        ))}
      </div>
      <strong>
        <T v={praise} />
      </strong>
      {children}
      <button type="button" className="pill-btn primary" onClick={onNext} data-testid="game-next" autoFocus>
        <Icon name="next" />
        <T v={{ zh: '下一题', en: 'Next' }} />
      </button>
    </div>
  );
}
