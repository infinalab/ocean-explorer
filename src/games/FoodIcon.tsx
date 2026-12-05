import type { Bi, FoodId } from '../data/schema';

export const FOOD_LABEL: Record<FoodId, Bi> = {
  krill: { zh: '磷虾', en: 'Krill' },
  plankton: { zh: '浮游生物', en: 'Plankton' },
  fish: { zh: '小鱼', en: 'Fish' },
  squid: { zh: '乌贼', en: 'Squid' },
  seagrass: { zh: '海草', en: 'Seagrass' },
  jellyfish: { zh: '水母', en: 'Jellyfish' },
  shellfish: { zh: '贝壳类', en: 'Shellfish' },
  'marine-snow': { zh: '海洋雪', en: 'Marine snow' },
  seals: { zh: '海豹', en: 'Seals' },
  algae: { zh: '藻类', en: 'Algae' },
  carrion: { zh: '动物遗骸', en: 'Leftovers' },
  bacteria: { zh: '细菌', en: 'Bacteria' },
  shrimp: { zh: '小虾', en: 'Shrimp' },
  worms: { zh: '小虫子', en: 'Worms' },
  'sea-urchins': { zh: '海胆', en: 'Sea urchins' },
  coral: { zh: '珊瑚', en: 'Coral' },
};

/** Friendly food illustrations for the feeding game. */
export function FoodIcon({ id, size = 80 }: { id: FoodId; size?: number }) {
  const g: Record<FoodId, JSX.Element> = {
    krill: (
      <g>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${10 + i * 18},${20 + (i % 2) * 18})`}>
            <path d="M0,10 q10,-12 26,-4 q-4,8 -14,10 q-8,0 -12,-6z" fill="#ff8a5c" stroke="#b5482a" strokeWidth="1.2" />
            <circle cx="4" cy="8" r="2" fill="#222" />
          </g>
        ))}
      </g>
    ),
    plankton: (
      <g>
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={14 + (i % 3) * 18 + (i % 2) * 4} cy={16 + Math.floor(i / 3) * 18} r={4 + (i % 3)} fill={i % 2 ? '#8fe6b0' : '#bfefff'} stroke="#3b8a6a" strokeWidth="1" />
        ))}
      </g>
    ),
    fish: (
      <g>
        <path d="M10,40 q20,-22 44,0 q-24,22 -44,0z" fill="#9fc6e8" stroke="#3d6a91" strokeWidth="1.5" />
        <path d="M54,40 l14,-10 v20z" fill="#7ea9d1" stroke="#3d6a91" strokeWidth="1.5" />
        <circle cx="20" cy="37" r="3" fill="#222" />
      </g>
    ),
    squid: (
      <g>
        <path d="M40,6 q14,10 10,34 h-20 q-4,-24 10,-34z" fill="#f2a6a0" stroke="#a5524c" strokeWidth="1.5" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${32 + i * 4},40 q${(i - 2) * 3},14 ${(i - 2) * 5},26`} stroke="#c9706a" strokeWidth="3" fill="none" strokeLinecap="round" />
        ))}
        <circle cx="36" cy="32" r="2.5" fill="#222" />
        <circle cx="44" cy="32" r="2.5" fill="#222" />
      </g>
    ),
    seagrass: (
      <g>
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${18 + i * 11},74 q${i % 2 ? 10 : -8},-30 ${i % 2 ? -2 : 4},-62`} stroke="#4fae5a" strokeWidth="6" fill="none" strokeLinecap="round" />
        ))}
      </g>
    ),
    jellyfish: (
      <g>
        <path d="M18,36 q22,-34 44,0z" fill="#d8b8f0" stroke="#8b62ad" strokeWidth="1.5" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${24 + i * 10},36 q4,10 0,20 q-4,10 0,18`} stroke="#b08bd0" strokeWidth="2" fill="none" />
        ))}
      </g>
    ),
    shellfish: (
      <g>
        <path d="M12,56 q28,-56 56,0z" fill="#f2d3b2" stroke="#a87c52" strokeWidth="1.5" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M40,26 L${18 + i * 11},56`} stroke="#c9a37a" strokeWidth="1.2" />
        ))}
        <circle cx="58" cy="64" r="8" fill="#e8a17a" stroke="#a5603a" />
      </g>
    ),
    'marine-snow': (
      <g>
        {Array.from({ length: 14 }, (_, i) => (
          <circle key={i} cx={10 + ((i * 23) % 60)} cy={10 + ((i * 37) % 60)} r={2 + (i % 3)} fill="#f2f5f8" opacity={0.9} />
        ))}
      </g>
    ),
    seals: (
      <g>
        <path d="M10,46 q10,-18 40,-14 q16,2 22,12 q-30,12 -62,2z" fill="#9aa3ac" stroke="#555f69" strokeWidth="1.5" />
        <circle cx="16" cy="42" r="2.5" fill="#222" />
      </g>
    ),
    algae: (
      <g>
        {Array.from({ length: 8 }, (_, i) => (
          <circle key={i} cx={16 + (i % 4) * 16} cy={26 + Math.floor(i / 4) * 22} r={8} fill={i % 2 ? '#7ccf7a' : '#a9dc6b'} opacity={0.85} />
        ))}
      </g>
    ),
    carrion: (
      <g>
        <path d="M10,46 h60" stroke="#e8e0cc" strokeWidth="8" strokeLinecap="round" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${18 + i * 11},46 q-4,-18 4,-28`} stroke="#d9d0bb" strokeWidth="4" fill="none" strokeLinecap="round" />
        ))}
      </g>
    ),
    bacteria: (
      <g>
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} x={12 + (i % 4) * 15} y={20 + Math.floor(i / 4) * 24} width="12" height="22" rx="6" fill={i % 2 ? '#ffd07a' : '#f7a85c'} transform={`rotate(${i * 25} ${18 + (i % 4) * 15} ${31 + Math.floor(i / 4) * 24})`} />
        ))}
      </g>
    ),
    shrimp: (
      <g>
        <path d="M14,30 q30,-20 50,6 q-6,20 -26,22 q-10,0 -14,-8" fill="#ff9e7a" stroke="#b0522f" strokeWidth="1.5" />
        <path d="M14,30 q-6,-10 -2,-20" stroke="#b0522f" strokeWidth="1.2" fill="none" />
        <circle cx="20" cy="30" r="2.5" fill="#222" />
      </g>
    ),
    worms: (
      <g>
        <path d="M10,50 q10,-20 20,0 t20,0 t20,0" stroke="#e48aa0" strokeWidth="7" fill="none" strokeLinecap="round" />
      </g>
    ),
    'sea-urchins': (
      <g>
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return <line key={i} x1={40} y1={42} x2={40 + Math.cos(a) * 30} y2={42 + Math.sin(a) * 30} stroke="#6b3d8a" strokeWidth="2.5" strokeLinecap="round" />;
        })}
        <circle cx="40" cy="42" r="16" fill="#7c4aa0" />
      </g>
    ),
    coral: (
      <g>
        <path d="M40,74 v-26 M40,52 l-14,-16 M40,52 l14,-18 M26,36 l-6,-12 M26,36 l6,-14 M54,34 l8,-12 M54,34 l-4,-14" stroke="#ff7f6b" strokeWidth="6" strokeLinecap="round" fill="none" />
      </g>
    ),
  };
  return (
    <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
      {g[id]}
    </svg>
  );
}
