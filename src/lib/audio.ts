/**
 * Procedural Web Audio engine. Every sound is synthesized: no audio files.
 * Animal sounds are ILLUSTRATIVE approximations (clearly labelled in the UI).
 * The AudioContext is only created after a user gesture.
 */
import type { SoundId } from '../data/schema';
import { settingsStore } from './storage';

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let ambientGain: GainNode | null = null;
let ambientFilter: BiquadFilterNode | null = null;
let droneOsc: OscillatorNode | null = null;
let droneGain: GainNode | null = null;
let ambientStarted = false;
let bubbleTimer: ReturnType<typeof setTimeout> | undefined;
let currentDepth = 0;

const AC: typeof AudioContext | undefined =
  typeof window !== 'undefined' ? window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext : undefined;

export const audioSupported = !!AC;

function ensure(): AudioContext | null {
  if (!AC) return null;
  if (!ctx) {
    ctx = new AC();
    master = ctx.createGain();
    master.connect(ctx.destination);
    applyVolume();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function applyVolume() {
  const s = settingsStore.get();
  if (master && ctx) master.gain.setTargetAtTime(s.sound ? s.volume : 0, ctx.currentTime, 0.1);
  if (ambientGain && ctx) ambientGain.gain.setTargetAtTime(s.sound && s.ambient ? 0.22 : 0, ctx.currentTime, 0.6);
}

settingsStore.subscribe(() => {
  applyVolume();
  const s = settingsStore.get();
  if (s.sound && s.ambient) startAmbient();
});

/** Call from any user gesture handler to unlock audio on iOS/Safari. */
export function unlockAudio() {
  const s = settingsStore.get();
  if (!s.sound) return;
  ensure();
  if (s.ambient) startAmbient();
}

function noiseBuffer(c: AudioContext, seconds = 2, brown = true): AudioBuffer {
  const len = Math.floor(c.sampleRate * seconds);
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    if (brown) {
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.5;
    } else d[i] = w;
  }
  return buf;
}

function startAmbient() {
  const c = ensure();
  if (!c || !master || ambientStarted) return;
  ambientStarted = true;
  ambientGain = c.createGain();
  ambientGain.gain.value = 0;
  ambientGain.connect(master);

  const src = c.createBufferSource();
  src.buffer = noiseBuffer(c, 4, true);
  src.loop = true;
  ambientFilter = c.createBiquadFilter();
  ambientFilter.type = 'lowpass';
  ambientFilter.frequency.value = 600;
  ambientFilter.Q.value = 0.5;
  // slow swell
  const lfo = c.createOscillator();
  const lfoGain = c.createGain();
  lfo.frequency.value = 0.08;
  lfoGain.gain.value = 180;
  lfo.connect(lfoGain).connect(ambientFilter.frequency);
  lfo.start();
  src.connect(ambientFilter).connect(ambientGain);
  src.start();

  droneOsc = c.createOscillator();
  droneOsc.type = 'sine';
  droneOsc.frequency.value = 55;
  droneGain = c.createGain();
  droneGain.gain.value = 0;
  droneOsc.connect(droneGain).connect(ambientGain);
  droneOsc.start();
  applyVolume();
  setAmbientDepth(currentDepth);
  scheduleBubble();
}

/** Ambient brightness follows depth: brighter near the surface, a low hum in the deep. */
export function setAmbientDepth(depth: number) {
  currentDepth = depth;
  if (!ctx || !ambientFilter || !droneGain || !droneOsc) return;
  const t = ctx.currentTime;
  const k = Math.min(1, depth / 4000);
  ambientFilter.frequency.setTargetAtTime(700 - 520 * k, t, 0.8);
  droneGain.gain.setTargetAtTime(0.05 + 0.18 * k, t, 1.2);
  droneOsc.frequency.setTargetAtTime(58 - 18 * k, t, 1.5);
}

function scheduleBubble() {
  clearTimeout(bubbleTimer);
  const delay = 1500 + Math.random() * (currentDepth < 300 ? 2500 : 9000);
  bubbleTimer = setTimeout(() => {
    const s = settingsStore.get();
    if (s.sound && s.ambient && document.visibilityState === 'visible') bubble(0.04);
    scheduleBubble();
  }, delay);
}

function env(g: GainNode, t: number, peak: number, attack: number, release: number) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + release);
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', peak = 0.2, glideTo?: number) {
  const c = ctx!;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, start);
  if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, start + dur);
  env(g, start, peak, Math.min(0.05, dur / 4), dur);
  o.connect(g).connect(master!);
  o.start(start);
  o.stop(start + dur + 0.1);
  return o;
}

function noiseBurst(start: number, dur: number, freq: number, q: number, peak = 0.3) {
  const c = ctx!;
  const s = c.createBufferSource();
  s.buffer = noiseBuffer(c, Math.max(0.05, dur + 0.05), false);
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = freq;
  f.Q.value = q;
  const g = c.createGain();
  env(g, start, peak, 0.004, dur);
  s.connect(f).connect(g).connect(master!);
  s.start(start);
  s.stop(start + dur + 0.1);
}

function ready(): boolean {
  if (!settingsStore.get().sound) return false;
  return !!ensure() && !!master;
}

export function bubble(peak = 0.08) {
  if (!ready()) return;
  const t = ctx!.currentTime;
  const f = 300 + Math.random() * 500;
  tone(f, t, 0.12, 'sine', peak, f * 2.2);
}

export type Sfx = 'ping' | 'shutter' | 'pop' | 'chime' | 'success' | 'soft' | 'tap' | 'whoosh' | 'achievement';

export function sfx(kind: Sfx) {
  if (!ready()) return;
  const t = ctx!.currentTime;
  switch (kind) {
    case 'ping':
      tone(1150, t, 0.9, 'sine', 0.25);
      tone(1150, t + 0.55, 0.7, 'sine', 0.07);
      break;
    case 'shutter':
      noiseBurst(t, 0.06, 3000, 1, 0.4);
      noiseBurst(t + 0.08, 0.05, 2000, 1, 0.25);
      break;
    case 'pop':
      tone(220, t, 0.25, 'sine', 0.3, 520);
      break;
    case 'chime':
      [523, 659, 784].forEach((f, i) => tone(f, t + i * 0.09, 0.5, 'triangle', 0.12));
      break;
    case 'success':
      [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.1, 0.55, 'triangle', 0.14));
      break;
    case 'achievement':
      [392, 523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.12, 0.8, 'sine', 0.12));
      break;
    case 'soft':
      tone(440, t, 0.3, 'sine', 0.1);
      tone(392, t + 0.18, 0.4, 'sine', 0.1);
      break;
    case 'tap':
      tone(880, t, 0.08, 'sine', 0.06);
      break;
    case 'whoosh':
      noiseBurst(t, 0.6, 500, 0.7, 0.15);
      break;
  }
}

/** Illustrative animal sounds (not recordings). Returns duration in seconds. */
export function animalSound(id: SoundId): number {
  if (!ready()) return 0;
  const t = ctx!.currentTime;
  switch (id) {
    case 'whale-song': {
      // Real blue whale calls are mostly below human hearing; this is shifted up.
      const o = tone(110, t, 2.6, 'sine', 0.35, 70);
      const v = ctx!.createOscillator();
      const vg = ctx!.createGain();
      v.frequency.value = 5;
      vg.gain.value = 3;
      v.connect(vg).connect(o.frequency);
      v.start(t);
      v.stop(t + 2.8);
      return 2.8;
    }
    case 'humpback-song':
      tone(280, t, 0.9, 'sine', 0.25, 620);
      tone(620, t + 0.9, 0.8, 'sine', 0.22, 380);
      tone(380, t + 1.8, 1.0, 'triangle', 0.15, 240);
      return 2.9;
    case 'dolphin-click':
      for (let i = 0; i < 14; i++) noiseBurst(t + i * 0.035, 0.012, 6000, 4, 0.3);
      tone(5000, t + 0.6, 0.5, 'sine', 0.08, 9000);
      tone(9000, t + 1.1, 0.4, 'sine', 0.07, 6000);
      return 1.6;
    case 'orca-call':
      tone(1200, t, 0.35, 'sawtooth', 0.06, 1800);
      tone(1800, t + 0.35, 0.5, 'sawtooth', 0.06, 900);
      return 1;
    case 'seal-bark':
      for (let i = 0; i < 3; i++) {
        noiseBurst(t + i * 0.35, 0.18, 500, 3, 0.4);
        tone(260, t + i * 0.35, 0.18, 'square', 0.04, 180);
      }
      return 1.2;
    case 'otter-squeak':
      tone(1800, t, 0.18, 'sine', 0.12, 2600);
      tone(2200, t + 0.25, 0.2, 'sine', 0.12, 1700);
      return 0.6;
    case 'shrimp-snap':
      for (let i = 0; i < 5; i++) noiseBurst(t + i * 0.22 + Math.random() * 0.05, 0.01, 4000, 0.8, 0.5);
      return 1.2;
    case 'fish-grunt':
      for (let i = 0; i < 4; i++) tone(110, t + i * 0.16, 0.1, 'square', 0.06, 90);
      return 0.8;
    case 'sperm-click':
      for (let i = 0; i < 10; i++) noiseBurst(t + i * 0.18, 0.015, 2500, 2, 0.45);
      return 1.9;
  }
  return 0;
}
