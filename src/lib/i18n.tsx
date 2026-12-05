import type { ReactNode } from 'react';
import type { Bi } from '../data/schema';
import { settingsStore, type LangMode } from './storage';
import { useStore } from './store';

export const useLang = (): LangMode => useStore(settingsStore, (s) => s.lang);

/** Plain-text rendering of a bilingual string for attributes (aria-label, title). */
export function txt(v: Bi, mode: LangMode, sep = ' · '): string {
  if (mode === 'zh') return v.zh;
  if (mode === 'en') return v.en;
  return `${v.zh}${sep}${v.en}`;
}

/** Primary language for speech/number formatting in a mode. */
export const primaryLang = (mode: LangMode): 'zh' | 'en' => (mode === 'en' ? 'en' : 'zh');

/**
 * Render bilingual text. In bilingual mode Chinese is primary and English
 * follows as a softer secondary line (or inline with `inline`).
 */
export function T({ v, inline, className }: { v: Bi; inline?: boolean; className?: string }): ReactNode {
  const mode = useLang();
  if (mode === 'zh') return <span lang="zh-CN" className={className}>{v.zh}</span>;
  if (mode === 'en') return <span lang="en" className={className}>{v.en}</span>;
  if (inline)
    return (
      <span className={className}>
        <span lang="zh-CN">{v.zh}</span>
        <span className="bi-sep"> · </span>
        <span lang="en" className="bi-en">{v.en}</span>
      </span>
    );
  return (
    <span className={`bi ${className ?? ''}`}>
      <span lang="zh-CN" className="bi-zh">{v.zh}</span>
      <span lang="en" className="bi-en">{v.en}</span>
    </span>
  );
}

/** Shorthand constructor. */
export const bi = (zh: string, en: string): Bi => ({ zh, en });
