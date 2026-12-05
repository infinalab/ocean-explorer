import { useEffect, useState } from 'react';
import { useStore } from '../lib/store';
import { settingsStore, updateSettings } from '../lib/storage';
import { uiStore } from '../lib/ui';
import { cameraStore, darknessAt } from '../scene/camera';
import { txt, useLang, T } from '../lib/i18n';
import { sfx } from '../lib/audio';

export const SUB_COLORS = ['#ffc23d', '#ff6b5e', '#4fd1a5', '#5aa9ff', '#c58bff', '#f4f4f4'];

/** The friendly exploration submarine (fixed on screen, faces left). */
export function Submarine() {
  const color = useStore(settingsStore, (s) => s.subColor);
  const showPilot = useStore(settingsStore, (s) => s.showPilot);
  const pilotPhoto = useStore(settingsStore, (s) => s.pilotPhoto);
  const [pilotFailed, setPilotFailed] = useState(false);
  // Uploaded photo wins; otherwise use the optional local file public/explorer.jpg.
  const pilotSrc = !showPilot ? null : pilotPhoto ?? (pilotFailed ? null : `${import.meta.env.BASE_URL}explorer.jpg`);
  const headlights = useStore(settingsStore, (s) => s.headlights);
  const dark = useStore(cameraStore, (s) => Math.round(darknessAt(s.depth) * 20) / 20);
  const sonarUntil = useStore(uiStore, (s) => s.sonarUntil);
  const lang = useLang();
  const [picker, setPicker] = useState(false);
  const [, force] = useState(0);
  useEffect(() => {
    if (sonarUntil > Date.now()) {
      const t = setTimeout(() => force((n) => n + 1), sonarUntil - Date.now() + 50);
      return () => clearTimeout(t);
    }
  }, [sonarUntil]);
  const sonar = sonarUntil > Date.now();
  const beam = headlights ? Math.max(0.15, dark) : 0;

  return (
    <div className="sub-wrap">
      {sonar && <div className="sonar-ring" key={sonarUntil} aria-hidden="true" />}
      <div className="headlight" style={{ opacity: beam }} aria-hidden="true" />
      <button type="button" className="sub" aria-label={txt({ zh: '潜水艇：选择颜色', en: 'Submarine: choose a color' }, lang)} aria-expanded={picker} onClick={() => setPicker((v) => !v)}>
        <svg viewBox="0 0 200 130" overflow="visible" width="100%" height="100%" aria-hidden="true">
          <defs>
            <linearGradient id="subBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0.45" />
              <stop offset="0.4" stopColor="#fff" stopOpacity="0" />
              <stop offset="1" stopColor="#000" stopOpacity="0.25" />
            </linearGradient>
            <radialGradient id="subGlass" cx="0.35" cy="0.3" r="0.8">
              <stop offset="0" stopColor="#e6fbff" />
              <stop offset="1" stopColor="#7cc9e6" />
            </radialGradient>
            <clipPath id="subWindow">
              <circle cx="84" cy="47" r="38" />
            </clipPath>
          </defs>
          {/* propeller + tail */}
          <g className="prop" style={{ transformOrigin: '194px 86px' }}>
            <ellipse cx="194" cy="86" rx="4.5" ry="19" fill="#5b6470" />
          </g>
          <path d="M176,86 l16,-12 v24z" fill="#7c8794" />
          {/* periscope + hatch behind the dome */}
          <path d="M140,54 v-20 h12" stroke="#5b6470" strokeWidth="4" fill="none" strokeLinecap="round" />
          <rect x="124" y="44" width="34" height="18" rx="7" fill={color} />
          <rect x="124" y="44" width="34" height="18" rx="7" fill="url(#subBody)" />
          {/* hull */}
          <ellipse cx="112" cy="88" rx="82" ry="34" fill={color} />
          <ellipse cx="112" cy="88" rx="82" ry="34" fill="url(#subBody)" />
          <path d="M64,116 q46,12 96,0" stroke="#3d4a58" strokeWidth="3" fill="none" opacity="0.4" />
          <circle cx="146" cy="90" r="8" fill="#bdeeff" stroke="#3d4a58" strokeWidth="3" />
          <circle cx="170" cy="90" r="7" fill="#bdeeff" stroke="#3d4a58" strokeWidth="3" />
          {/* cockpit dome with the pilot */}
          <circle cx="84" cy="47" r="38" fill="url(#subGlass)" />
          {pilotSrc && (
            <image
              href={pilotSrc}
              x="46"
              y="9"
              width="76"
              height="76"
              preserveAspectRatio="xMidYMid slice"
              clipPath="url(#subWindow)"
              onError={() => setPilotFailed(true)}
            />
          )}
          <path d="M56,28 a34,34 0 0 1 26,-15" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />
          <circle cx="84" cy="47" r="38" fill="none" stroke="#3d4a58" strokeWidth="6" />
          <circle cx="84" cy="47" r="41.5" fill="none" stroke={color} strokeWidth="2.5" opacity="0.9" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <circle key={deg} cx={84 + 38 * Math.cos((deg * Math.PI) / 180)} cy={47 + 38 * Math.sin((deg * Math.PI) / 180)} r="1.8" fill="#c9d3dc" />
          ))}
          {/* headlight */}
          <rect x="22" y="92" width="14" height="9" rx="4" fill={headlights ? '#fff6c8' : '#6c7580'} />
        </svg>
      </button>
      {picker && (
        <div className="sub-picker" role="dialog" aria-label={txt({ zh: '潜水艇颜色', en: 'Submarine color' }, lang)}>
          <span className="picker-title">
            <T v={{ zh: '选一个颜色', en: 'Pick a color' }} inline />
          </span>
          <div className="swatches">
            {SUB_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                className={`swatch ${c === color ? 'on' : ''}`}
                style={{ background: c }}
                aria-label={c}
                onClick={() => {
                  sfx('tap');
                  updateSettings({ subColor: c });
                  setPicker(false);
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
