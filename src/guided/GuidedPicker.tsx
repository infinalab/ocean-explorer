import { Modal } from '../ui/Modal';
import { closeSheet, openSheet } from '../lib/ui';
import { T } from '../lib/i18n';
import { TOURS } from './tours';
import { startTour } from './guided';
import { Icon } from '../ui/Icon';
import { useStore } from '../lib/store';
import { settingsStore, updateSettings } from '../lib/storage';
import { unlockAudio } from '../lib/audio';

export default function GuidedPicker() {
  const sound = useStore(settingsStore, (s) => s.sound);
  return (
    <Modal title={{ zh: '导览潜水', en: 'Guided Dive' }} onClose={closeSheet} onBack={() => openSheet({ kind: 'menu' })} testid="guided">
      <div className="tour-list">
        {TOURS.map((t) => (
          <button
            key={t.id}
            type="button"
            className="tour-card"
            onClick={() => {
              unlockAudio();
              closeSheet();
              startTour(t.id);
            }}
            data-testid={`tour-${t.id}`}
          >
            <span className="tile-icon">
              <Icon name="play" size={28} />
            </span>
            <span>
              <strong>
                <T v={t.title} />
              </strong>
              <small>
                <T v={t.desc} />
              </small>
            </span>
          </button>
        ))}
      </div>
      <label className="setting-row">
        <span>
          <T v={{ zh: '打开讲解声音', en: 'Turn on narration sound' }} />
        </span>
        <button type="button" role="switch" aria-checked={sound} className={`switch ${sound ? 'on' : ''}`} onClick={() => updateSettings({ sound: !sound })}>
          <span />
        </button>
      </label>
    </Modal>
  );
}
