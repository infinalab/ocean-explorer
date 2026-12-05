import { useEffect, useRef } from 'react';
import { useStore } from '../lib/store';
import { settingsStore } from '../lib/storage';

/**
 * Darkness overlay with a beam that follows the pointer/finger. Only active in
 * dark water (CSS uses --dark). Bioluminescent animals render above it.
 */
export function Flashlight() {
  const on = useStore(settingsStore, (s) => s.flashlight);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = document.documentElement.style;
    const move = (e: PointerEvent) => {
      el.setProperty('--fx', `${e.clientX}px`);
      el.setProperty('--fy', `${e.clientY}px`);
    };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', move);
    };
  }, []);
  return <div ref={ref} className={`darkness ${on ? 'beam' : 'nobeam'}`} aria-hidden="true" />;
}
