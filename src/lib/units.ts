export type Units = 'm' | 'ft';
const M_TO_FT = 3.28084;

export function fmtDepth(m: number, units: Units, lang: 'zh' | 'en' = 'en'): string {
  const v = units === 'ft' ? m * M_TO_FT : m;
  const n = Math.round(v).toLocaleString(lang === 'zh' ? 'zh-CN' : 'en-US');
  if (units === 'ft') return lang === 'zh' ? `${n} 英尺` : `${n} ft`;
  return lang === 'zh' ? `${n} 米` : `${n} m`;
}

export function fmtLength(m: number, units: Units): string {
  if (units === 'ft') {
    const ft = m * M_TO_FT;
    if (ft < 1) return `${(ft * 12).toFixed(ft * 12 < 1 ? 2 : 1).replace(/\.0$/, '')} in`;
    return `${ft < 10 ? ft.toFixed(1).replace(/\.0$/, '') : Math.round(ft)} ft`;
  }
  if (m < 0.01) return `${+(m * 1000).toPrecision(2)} mm`;
  if (m < 1) return `${+(m * 100).toPrecision(2)} cm`;
  return `${m < 10 ? +m.toFixed(1) : Math.round(m)} m`;
}

export function fmtLengthRange(v: number | [number, number], units: Units): string {
  if (Array.isArray(v)) return `${fmtLength(v[0], units)} – ${fmtLength(v[1], units)}`;
  return fmtLength(v, units);
}

export const avgLength = (v: number | [number, number]) => (Array.isArray(v) ? (v[0] + v[1]) / 2 : v);
