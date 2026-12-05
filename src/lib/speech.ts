/**
 * Web Speech API wrapper: one queue, never overlapping, slow and clear.
 * Degrades gracefully: `speechSupported` is false when the API is missing.
 */
import { createStore } from './store';

export type SpeechLang = 'zh' | 'en';
export interface SpeechItem {
  text: string;
  lang: SpeechLang;
}

export const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;

/** Id of whatever is currently speaking (for button highlight), or null. */
export const speakingStore = createStore<string | null>(null);

let voices: SpeechSynthesisVoice[] = [];
function refreshVoices() {
  if (!speechSupported) return;
  voices = window.speechSynthesis.getVoices();
}
if (speechSupported) {
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
}

const PREFERRED: Record<SpeechLang, RegExp[]> = {
  zh: [/zh[-_]CN/i, /cmn/i, /zh/i],
  en: [/en[-_]US/i, /en[-_]GB/i, /en/i],
};
const NICE_NAMES = /(Google|Natural|Premium|Enhanced|Samantha|Tingting|Ting-Ting|Meijia|Xiaoxiao|Yunxi|Daniel|Karen)/i;

function pickVoice(lang: SpeechLang): SpeechSynthesisVoice | undefined {
  for (const re of PREFERRED[lang]) {
    const matching = voices.filter((v) => re.test(v.lang));
    if (matching.length) return matching.find((v) => NICE_NAMES.test(v.name)) ?? matching[0];
  }
  return undefined;
}

export const hasVoice = (lang: SpeechLang) => speechSupported && (voices.length === 0 || !!pickVoice(lang));

let generation = 0;

/** Speak a sequence of items. Cancels anything already speaking. */
export function speak(items: SpeechItem[], id = 'speech'): void {
  if (!speechSupported || items.length === 0) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const gen = ++generation;
  speakingStore.set(id);
  items.forEach((item, i) => {
    const u = new SpeechSynthesisUtterance(item.text);
    u.lang = item.lang === 'zh' ? 'zh-CN' : 'en-US';
    const v = pickVoice(item.lang);
    if (v) u.voice = v;
    u.rate = item.lang === 'zh' ? 0.8 : 0.82;
    u.pitch = 1.08;
    u.volume = 1;
    if (i === items.length - 1) {
      const done = () => {
        if (gen === generation) speakingStore.set(null);
      };
      u.onend = done;
      u.onerror = done;
    }
    synth.speak(u);
  });
}

export function stopSpeech() {
  if (!speechSupported) return;
  generation++;
  window.speechSynthesis.cancel();
  speakingStore.set(null);
}

export const isSpeaking = () => speechSupported && window.speechSynthesis.speaking;
