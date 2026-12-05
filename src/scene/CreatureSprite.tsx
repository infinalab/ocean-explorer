import { memo, type CSSProperties } from 'react';
import { CreatureArt } from '../creatures/art';
import type { Placement } from './layout';
import { txt, useLang } from '../lib/i18n';

interface Props {
  p: Placement;
  docTop: number;
  discovered: boolean;
  selected: boolean;
  sonar: boolean;
  onOpen: (id: string) => void;
}

/** One creature in the ocean: positioned in document space so native scroll moves it. */
export const CreatureSprite = memo(function CreatureSprite({ p, discovered, selected, sonar, onOpen }: Props) {
  const lang = useLang();
  const { c } = p;
  const style: CSSProperties = {
    top: p.docY - p.h / 2,
    left: p.x,
    width: p.w,
    height: p.h,
    ['--dx' as string]: `${p.swimDx}px`,
    ['--dur' as string]: `${p.swimDur}s`,
    ['--delay' as string]: `${p.delay}s`,
  };
  const cls = [
    'creature',
    p.benthic ? 'benthic' : p.drifter ? 'drifter' : 'swimmer',
    c.art.glow ? 'bio' : '',
    c.displayDepth > 350 ? 'deep' : '',
    discovered ? 'found' : 'new',
    selected ? 'selected' : '',
    sonar && !discovered ? 'sonar-hit' : '',
    p.swimDx < 0 ? 'starts-left' : 'starts-right',
  ].join(' ');
  return (
    <button
      type="button"
      className={cls}
      style={style}
      data-id={c.id}
      aria-label={txt(c.name, lang)}
      onClick={(e) => {
        e.stopPropagation();
        onOpen(c.id);
      }}
    >
      <span className="swim">
        <span className="flip">
          <span className="bob">
            <CreatureArt spec={c.art} />
            {sonar && !discovered && <CreatureArt spec={c.art} silhouette className="sonar-ghost" />}
          </span>
        </span>
      </span>
      {p.benthic && <span className={`ledge ${p.side}`} aria-hidden="true" />}
      {!discovered && c.star && <span className="sparkle" aria-hidden="true" />}
    </button>
  );
});
