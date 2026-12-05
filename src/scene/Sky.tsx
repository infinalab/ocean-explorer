import { SKY_VH } from '../lib/depthMap';
import { cameraStore, startAutoDescent, glideToDepth } from './camera';
import { useStore } from '../lib/store';
import { T } from '../lib/i18n';
import { Icon } from '../ui/Icon';
import { openSheet } from '../lib/ui';
import { unlockAudio, sfx } from '../lib/audio';
import { recordDive } from '../lib/progress';
import { settingsStore } from '../lib/storage';

/** Sky, sun, clouds and the title above the sea surface. */
export function Sky() {
  const vh = useStore(cameraStore, (s) => s.vh);
  const h = SKY_VH * vh;
  return (
    <section className="sky" style={{ height: h }}>
      <div className="sun" />
      <div className="cloud c1" />
      <div className="cloud c2" />
      <div className="cloud c3" />
      <div className="hero">
        <h1>
          <span className="hero-zh">深海探险家</span>
          <span className="hero-en">Ocean Explorer</span>
        </h1>
        <p className="tagline">
          <T v={{ zh: '你能潜到多深？', en: 'How deep can you go?' }} />
        </p>
        <div className="hero-actions">
          <button
            type="button"
            className="pill-btn primary"
            onClick={() => {
              unlockAudio();
              sfx('whoosh');
              recordDive();
              glideToDepth(8, { reduced: settingsStore.get().reducedMotion });
            }}
          >
            <Icon name="down" />
            <T v={{ zh: '开始潜水', en: 'Start diving' }} />
          </button>
          <button
            type="button"
            className="pill-btn"
            onClick={() => {
              unlockAudio();
              openSheet({ kind: 'guided' });
            }}
          >
            <Icon name="compass" />
            <T v={{ zh: '导览潜水', en: 'Guided dive' }} />
          </button>
          <button
            type="button"
            className="pill-btn"
            onClick={() => {
              unlockAudio();
              recordDive();
              startAutoDescent(1);
            }}
          >
            <Icon name="play" />
            <T v={{ zh: '自动下潜', en: 'Auto descent' }} />
          </button>
        </div>
        <p className="scroll-hint" aria-hidden="true">
          <T v={{ zh: '向下滑动，潜入大海', en: 'Scroll down to dive' }} inline />
        </p>
      </div>
      <svg className="waves" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true">
        <path className="wave w1" d="M0,30 Q75,10 150,30 T300,30 T450,30 T600,30 T750,30 T900,30 T1050,30 T1200,30 V60 H0Z" />
        <path className="wave w2" d="M0,38 Q75,22 150,38 T300,38 T450,38 T600,38 T750,38 T900,38 T1050,38 T1200,38 V60 H0Z" />
      </svg>
    </section>
  );
}
