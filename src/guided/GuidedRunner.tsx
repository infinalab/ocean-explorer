import { useStore } from '../lib/store';
import { guidedStore, nextStop, togglePause, endTour } from './guided';
import { T } from '../lib/i18n';
import { Icon } from '../ui/Icon';
import { CREATURE_BY_ID } from '../data/creatures';
import { CreatureArt } from '../creatures/art';
import { selectCreature, openSheet } from '../lib/ui';

/** Narration card shown during a guided dive. */
export function GuidedRunner() {
  const g = useStore(guidedStore);
  if (!g.tour) return null;
  const stop = g.tour.stops[g.index];
  const c = stop.creature ? CREATURE_BY_ID[stop.creature] : undefined;
  return (
    <div className="guided-card" role="region" aria-label="Guided dive" data-testid="guided-card">
      <div className="guided-progress">
        <span style={{ width: `${((g.index + (g.phase === 'stopped' ? 1 : 0.5)) / g.tour.stops.length) * 100}%` }} />
      </div>
      <div className="guided-main">
        {c && (
          <button type="button" className="guided-art" onClick={() => selectCreature(c.id)} aria-label="Open animal card">
            <CreatureArt spec={c.art} />
          </button>
        )}
        <p className={g.phase === 'moving' ? 'moving' : ''}>{g.phase === 'moving' ? <T v={{ zh: '潜水中……', en: 'Diving…' }} inline /> : <T v={stop.line} />}</p>
      </div>
      <div className="guided-controls">
        <button type="button" className="round-btn" onClick={togglePause} aria-label={g.paused ? 'Resume' : 'Pause'} data-testid="guided-pause">
          <Icon name={g.paused ? 'play' : 'pause'} />
        </button>
        {stop.discovery && g.phase === 'stopped' && (
          <button type="button" className="round-btn" onClick={() => { if (!g.paused) togglePause(); openSheet({ kind: 'discovery', id: stop.discovery! }); }} aria-label="Learn more">
            <Icon name="flask" />
          </button>
        )}
        <button type="button" className="round-btn" onClick={nextStop} aria-label="Next stop" data-testid="guided-next">
          <Icon name="next" />
        </button>
        <button type="button" className="round-btn" onClick={endTour} aria-label="Exit tour" data-testid="guided-exit">
          <Icon name="close" />
        </button>
      </div>
      <span className="guided-step">
        {g.index + 1}/{g.tour.stops.length}
      </span>
    </div>
  );
}
