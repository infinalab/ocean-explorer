import type { LandmarkIcon as Kind } from '../data/landmarks';

/** Simple silhouettes for depth landmarks (illustrative, not to scale). */
export function LandmarkIcon({ kind, size = 64 }: { kind: Kind; size?: number }) {
  const s = { fill: 'currentColor' };
  const shapes: Record<Kind, JSX.Element> = {
    child: (
      <g {...s}>
        <circle cx="32" cy="12" r="7" />
        <path d="M24 22h16l3 18h-5l-1 20h-5l-1-14h-1l-1 14h-5l-1-20h-5z" />
      </g>
    ),
    pool: (
      <g fill="none" stroke="currentColor" strokeWidth="3">
        <path d="M8 20v36h48V20" />
        <path d="M8 30q6-4 12 0t12 0 12 0 12 0" />
        <path d="M46 8v26M54 8v26M46 14h8M46 22h8" />
      </g>
    ),
    bus: (
      <g {...s}>
        <rect x="20" y="4" width="24" height="54" rx="4" />
        <rect x="24" y="9" width="16" height="10" rx="1" fill="#0b2a44" />
        <rect x="24" y="23" width="16" height="6" fill="#0b2a44" />
        <rect x="24" y="33" width="16" height="6" fill="#0b2a44" />
        <rect x="24" y="43" width="16" height="6" fill="#0b2a44" />
      </g>
    ),
    liberty: (
      <g {...s}>
        <path d="M34 2l2 8-3 1 1 8 4 2-2 8 3 8-6 2v6h4v6h6v8H21v-8h6v-6h4v-6l-5-2 2-8-2-6 3-3-1-6 3-1-1-9z" />
        <path d="M30 18l-6-4 2-2 6 4z" />
      </g>
    ),
    goldengate: (
      <g fill="none" stroke="currentColor" strokeWidth="3">
        <path d="M18 4v56M46 4v56M18 8h28M18 18h28" />
        <path d="M2 40Q18 6 32 30T62 40M0 46h64" />
      </g>
    ),
    eiffel: (
      <g {...s}>
        <path d="M31 0h2l1 12 3 16 4 14 8 18h-8l-5-10h-8l-5 10h-8l8-18 4-14 3-16z" />
        <rect x="24" y="26" width="16" height="3" />
        <rect x="20" y="40" width="24" height="3" />
      </g>
    ),
    empire: (
      <g {...s}>
        <rect x="31" y="0" width="2" height="10" />
        <path d="M28 10h8v6h3v8h4v10h4v26H17V34h4V24h4v-8h3z" />
      </g>
    ),
    burj: (
      <g {...s}>
        <path d="M31 0h2l1 14 2 10 2 12 3 10 3 14H23l3-14 3-10 2-12 1-10z" />
      </g>
    ),
    everest: (
      <g {...s}>
        <path d="M0 60L22 18l6 8 8-22 10 20 6-6 12 42z" />
        <path d="M36 4l-5 12 5-3 3 5 4-2z" fill="#fff" />
      </g>
    ),
    diver: (
      <g {...s}>
        <circle cx="16" cy="28" r="6" />
        <path d="M20 26h22l8 4-8 4H22z" />
        <path d="M44 32l14 6-4 3-12-5z" />
        <rect x="22" y="20" width="14" height="5" rx="2" />
      </g>
    ),
    sub: (
      <g {...s}>
        <ellipse cx="30" cy="34" rx="22" ry="12" />
        <rect x="24" y="16" width="12" height="10" rx="3" />
        <path d="M52 34l10-6v12z" />
        <circle cx="22" cy="34" r="4" fill="#0b2a44" />
        <circle cx="34" cy="34" r="4" fill="#0b2a44" />
      </g>
    ),
    ship: (
      <g {...s}>
        <path d="M2 38h60l-8 14H8z" />
        <rect x="12" y="28" width="40" height="10" />
        <rect x="18" y="16" width="6" height="12" />
        <rect x="28" y="16" width="6" height="12" />
        <rect x="38" y="16" width="6" height="12" />
      </g>
    ),
    whale: (
      <g {...s}>
        <path d="M4 34c4-12 30-14 44-8 6 2 8-6 14-8-2 6-2 10 0 16-6-2-8-6-14-4-14 6-40 10-44 4z" />
      </g>
    ),
    flag: (
      <g {...s}>
        <rect x="18" y="6" width="3" height="54" />
        <path d="M21 8h26l-6 9 6 9H21z" />
      </g>
    ),
    wave: (
      <g fill="none" stroke="currentColor" strokeWidth="3">
        <path d="M4 24q7-8 14 0t14 0 14 0 14 0M4 38q7-8 14 0t14 0 14 0 14 0" />
      </g>
    ),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="landmark-icon">
      {shapes[kind]}
    </svg>
  );
}
