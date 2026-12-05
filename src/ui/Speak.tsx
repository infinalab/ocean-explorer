import { useStore } from '../lib/store';
import { speak, speakingStore, speechSupported, type SpeechItem } from '../lib/speech';
import { Icon } from './Icon';
import { useLang, txt } from '../lib/i18n';
import type { Bi } from '../data/schema';

/** Speaker button. Hidden entirely when speech synthesis is unavailable. */
export function SpeakButton({ items, id, label, compact, className }: { items: SpeechItem[]; id: string; label: Bi; compact?: boolean; className?: string }) {
  const speaking = useStore(speakingStore);
  const lang = useLang();
  if (!speechSupported) return null;
  return (
    <button type="button" className={`speak-btn ${speaking === id ? 'speaking' : ''} ${compact ? 'compact' : ''} ${className ?? ''}`} onClick={() => speak(items, id)} aria-label={txt(label, lang)} data-testid={`speak-${id}`}>
      <Icon name="speaker" size={compact ? 20 : 22} />
      {!compact && <span>{lang === 'en' ? label.en : lang === 'zh' ? label.zh : `${label.zh} ${label.en}`}</span>}
    </button>
  );
}

/** Build speech items for a bilingual text respecting language mode. */
export function biItems(v: Bi, mode: 'bi' | 'zh' | 'en'): SpeechItem[] {
  const out: SpeechItem[] = [];
  if (mode !== 'en') out.push({ text: v.zh, lang: 'zh' });
  if (mode !== 'zh') out.push({ text: v.en, lang: 'en' });
  return out;
}
