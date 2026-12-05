import type { CrabArt, ShrimpArt } from '../../data/schema';
import { BodyGrad, Eye, outlineOf, shade, type Ctx, type Rendered } from './util';

/* ============================== CRABS & LOBSTERS (front view) ============================== */
export function renderCrab(a: CrabArt, c: Ctx): Rendered {
  const p = a.palette;
  const v = a.variant;
  const id = c.id;
  const stroke = outlineOf(p.body);
  const leg = p.fin ?? shade(p.body, -0.08);

  if (v === 'lobster') {
    return {
      w: 240,
      h: 110,
      body: (
        <g>
          <defs>
            <BodyGrad id={id + 'b'} top={p.body} bottom={shade(p.body, -0.2)} />
          </defs>
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${86 + i * 12},66 q-4,18 -12,28`} stroke={leg} strokeWidth={2.4} fill="none" strokeLinecap="round" className="fx-legs" />
          ))}
          <path d="M60,50 C80,36 120,36 140,44 L200,46 C214,48 222,56 230,66 C220,70 206,70 196,66 L140,64 C120,70 80,68 60,60Z" fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.5} />
          {[150, 165, 180].map((x) => (
            <path key={x} d={`M${x},45 q3,10 0,20`} stroke={stroke} strokeWidth={1} fill="none" />
          ))}
          <path d="M60,52 C40,40 26,30 14,28 M60,56 C40,52 20,52 6,58" stroke={leg} strokeWidth={1.4} fill="none" />
          <path className="claw-l" d="M70,58 C56,70 40,80 24,82 C14,82 10,74 18,70 C28,68 40,64 52,56Z" fill={p.body} stroke={stroke} strokeWidth={1.4} />
          <Eye x={66} y={44} r={3} />
        </g>
      ),
    };
  }

  if (v === 'hermit') {
    return {
      w: 140,
      h: 120,
      body: (
        <g>
          <path d="M70,20 C110,18 126,52 120,80 C114,104 80,110 60,100 C80,94 92,80 88,62 C84,46 66,44 60,56 C54,40 56,22 70,20Z" fill={p.accent ?? '#e8d1a8'} stroke={shade(p.accent ?? '#e8d1a8', -0.4)} strokeWidth={1.5} />
          <path d="M70,40 C96,42 104,70 90,86 M80,30 C108,36 116,66 104,90" stroke={shade(p.accent ?? '#e8d1a8', -0.25)} strokeWidth={1.2} fill="none" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${46 + i * 8},84 q-6,14 -14,${20 + i * 2}`} stroke={leg} strokeWidth={4} fill="none" strokeLinecap="round" className="fx-legs" />
          ))}
          <ellipse cx="48" cy="76" rx="16" ry="12" fill={p.body} stroke={stroke} strokeWidth={1.3} />
          <path d="M36,80 C24,84 16,92 14,100 C22,104 32,100 38,92Z" fill={p.body} stroke={stroke} strokeWidth={1.3} />
          <path d="M40,64 l-6,-14 M48,62 l0,-14" stroke={stroke} strokeWidth={1.2} />
          <Eye x={34} y={50} r={3} />
          <Eye x={48} y={48} r={3} />
        </g>
      ),
    };
  }

  const W = v === 'spider' ? 260 : 200;
  const H = v === 'spider' ? 170 : 130;
  const cx = W / 2;
  const cy = v === 'spider' ? 60 : 62;
  const bw = v === 'spider' ? 30 : v === 'squat' ? 26 : 42;
  const bh = v === 'spider' ? 26 : v === 'squat' ? 30 : 30;
  const legLen = v === 'spider' ? 110 : v === 'yeti' ? 46 : v === 'king' ? 64 : 40;
  const legs: JSX.Element[] = [];
  for (let s = -1; s <= 1; s += 2)
    for (let i = 0; i < 4; i++) {
      const sx = cx + s * bw * 0.8;
      const sy = cy + (i - 1.5) * 7;
      const kx = sx + s * legLen * 0.55;
      const ky = sy - 18 + i * 4;
      const ex = sx + s * legLen * (0.9 + i * 0.04);
      const ey = cy + legLen * (v === 'spider' ? 0.9 : 0.7);
      legs.push(<path key={`${s}${i}`} d={`M${sx},${sy} L${kx},${ky} L${ex},${ey}`} stroke={leg} strokeWidth={v === 'spider' ? 3.4 : 4} fill="none" strokeLinejoin="round" strokeLinecap="round" />);
    }
  const clawSize = v === 'yeti' ? 1.3 : v === 'squat' ? 1.4 : v === 'spider' ? 0.7 : 1;
  const claw = (s: number) => {
    const bx = cx + s * bw * 0.7;
    const by = cy - bh * 0.4;
    const tx = cx + s * (bw + 36 * clawSize);
    const ty = cy - bh * 1.2 - 10 * clawSize;
    return (
      <g key={'claw' + s} className={s < 0 ? 'claw-l' : 'claw-r'} style={{ transformOrigin: `${bx}px ${by}px` }}>
        <path d={`M${bx},${by} Q${(bx + tx) / 2},${by - 10} ${tx},${ty + 10}`} stroke={leg} strokeWidth={5 * Math.min(1.2, clawSize)} fill="none" strokeLinecap="round" />
        <path d={`M${tx - 10 * s},${ty + 14} C${tx - 14 * s},${ty} ${tx},${ty - 12 * clawSize} ${tx + 6 * s},${ty - 6} C${tx + 2 * s},${ty} ${tx + 4 * s},${ty + 4} ${tx + 10 * s},${ty + 4} C${tx + 6 * s},${ty + 14} ${tx},${ty + 18} ${tx - 10 * s},${ty + 14}Z`} fill={v === 'yeti' ? '#f5efe2' : p.body} stroke={stroke} strokeWidth={1.3} />
        {v === 'yeti' &&
          Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={`M${tx - 8 * s + i * 1.6 * s},${ty + 2 + (i % 3) * 4} l${s * 6},${4 + (i % 2) * 3}`} stroke="#d9d0bd" strokeWidth={1} />
          ))}
      </g>
    );
  };
  return {
    w: W,
    h: H,
    body: (
      <g>
        <defs>
          <radialGradient id={id + 'b'} cx="0.5" cy="0.35" r="0.7">
            <stop offset="0" stopColor={shade(p.body, 0.25)} />
            <stop offset="1" stopColor={shade(p.body, -0.15)} />
          </radialGradient>
        </defs>
        <g className="fx-legs">{legs}</g>
        {claw(-1)}
        {claw(1)}
        <ellipse cx={cx} cy={cy} rx={bw} ry={bh} fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.6} />
        {v === 'king' &&
          Array.from({ length: 12 }, (_, i) => {
            const ang = (i / 12) * Math.PI * 2;
            return <path key={i} d={`M${cx + Math.cos(ang) * bw * 0.6},${cy + Math.sin(ang) * bh * 0.6} l${Math.cos(ang) * 6},${Math.sin(ang) * 6}`} stroke={stroke} strokeWidth={2} />;
          })}
        {v === 'squat' && [0, 1, 2].map((i) => <path key={i} d={`M${cx - bw * 0.8},${cy + i * 8 - 4} Q${cx},${cy + i * 8 - 10} ${cx + bw * 0.8},${cy + i * 8 - 4}`} stroke={stroke} strokeWidth={1} fill="none" />)}
        <path d={`M${cx - bw * 0.6},${cy - bh * 0.45} Q${cx},${cy - bh * 0.9} ${cx + bw * 0.6},${cy - bh * 0.45}`} stroke="#fff" strokeOpacity={0.3} strokeWidth={3} fill="none" strokeLinecap="round" />
        {v !== 'yeti' && (
          <>
            <path d={`M${cx - 8},${cy - bh + 4} l-2,-10 M${cx + 8},${cy - bh + 4} l2,-10`} stroke={stroke} strokeWidth={1.6} />
            <Eye x={cx - 10} y={cy - bh - 7} r={3.2} />
            <Eye x={cx + 10} y={cy - bh - 7} r={3.2} />
          </>
        )}
        <path d={`M${cx - 6},${cy + 6} q6,4 12,0`} stroke={stroke} strokeWidth={1.3} fill="none" />
      </g>
    ),
  };
}

/* ============================== SHRIMP, KRILL, ISOPODS, AMPHIPODS ============================== */
export function renderShrimp(a: ShrimpArt, c: Ctx): Rendered {
  const p = a.palette;
  const v = a.variant;
  const id = c.id;
  const stroke = outlineOf(p.body);
  const leg = p.fin ?? shade(p.body, 0.1);

  if (v === 'isopod') {
    // Top view, pill-bug like. curl-up behavior scales into a ball via CSS.
    return {
      w: 200,
      h: 130,
      body: (
        <g className="isopod">
          <defs>
            <radialGradient id={id + 'b'} cx="0.5" cy="0.4" r="0.7">
              <stop offset="0" stopColor={shade(p.body, 0.25)} />
              <stop offset="1" stopColor={shade(p.body, -0.15)} />
            </radialGradient>
          </defs>
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M${66 + i * 12},${36} l-4,-12 M${66 + i * 12},${94} l-4,12`} stroke={leg} strokeWidth={3} strokeLinecap="round" className="fx-legs" />
          ))}
          <path d="M30,60 C20,52 10,40 6,30 M30,70 C20,78 10,90 6,100" stroke={leg} strokeWidth={2} fill="none" />
          <path d="M40,65 C40,36 70,30 110,30 C150,30 172,40 178,65 C172,90 150,100 110,100 C70,100 40,94 40,65Z" fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.6} />
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M${62 + i * 15},34 Q${58 + i * 15},65 ${62 + i * 15},96`} stroke={stroke} strokeWidth={1.2} fill="none" opacity={0.7} />
          ))}
          <path d="M172,50 q20,4 22,15 q-2,11 -22,15" fill={shade(p.body, -0.05)} stroke={stroke} strokeWidth={1.2} />
          <path d="M60,44 Q110,34 160,44" stroke="#fff" strokeOpacity={0.3} strokeWidth={4} fill="none" strokeLinecap="round" />
          <ellipse cx={48} cy={52} rx={5} ry={7} fill="#2a2a2a" />
          <ellipse cx={48} cy={78} rx={5} ry={7} fill="#2a2a2a" />
        </g>
      ),
    };
  }

  if (v === 'copepod') {
    return {
      w: 120,
      h: 120,
      body: (
        <g opacity={0.9}>
          <path d="M44,40 C20,30 6,20 2,6 M44,40 C60,20 90,10 118,8" stroke={leg} strokeWidth={1.4} fill="none" />
          <path d="M40,40 C40,28 62,26 70,40 C76,56 64,78 56,90 L50,90 C40,76 36,56 40,40Z" fill={p.body} fillOpacity={0.8} stroke={stroke} strokeWidth={1.2} />
          <path d="M53,90 l-6,20 M53,90 l6,20" stroke={leg} strokeWidth={1.2} />
          <circle cx="56" cy="38" r="3" fill="#d83b3b" />
          {p.accent && <ellipse cx="55" cy="62" rx="6" ry="9" fill={p.accent} opacity={0.6} />}
        </g>
      ),
    };
  }

  // Side-view curved crustacean
  const W = v === 'amphipod' ? 200 : 210;
  const H = 110;
  const cy = 52;
  const segs = v === 'amphipod' ? 9 : 7;
  const curl = v === 'amphipod' ? 1.4 : 1;
  const pts = Array.from({ length: segs }, (_, i) => {
    const t = i / (segs - 1);
    return [40 + t * 140, cy - Math.sin(t * Math.PI) * 16 * curl + t * t * 18] as const;
  });
  const bodyR = v === 'amphipod' ? 20 : v === 'krill' ? 11 : v === 'mantis' ? 15 : 14;
  const translucent = v === 'krill' || v === 'vent-shrimp' || a.translucent;
  return {
    w: W,
    h: H,
    body: (
      <g opacity={translucent ? 0.85 : 1}>
        <defs>
          <BodyGrad id={id + 'b'} top={p.body} bottom={p.belly ?? shade(p.body, 0.3)} />
        </defs>
        {/* antennae */}
        <path d={`M${pts[0][0]},${pts[0][1] - 4} C10,${cy - 40} 6,${cy - 50} 2,${cy - 30}`} stroke={leg} strokeWidth={1.2} fill="none" className="fx-antenna" />
        <path d={`M${pts[0][0]},${pts[0][1]} C14,${cy - 10} 4,${cy + 6} 2,${cy + 20}`} stroke={leg} strokeWidth={1} fill="none" />
        {/* legs */}
        <g className="fx-legs">
          {pts.slice(0, segs - 2).map(([x, y], i) => (
            <path key={i} d={`M${x},${y + bodyR * 0.6} q${-4},${10} ${-2},${18 + (i % 2) * 3}`} stroke={leg} strokeWidth={v === 'amphipod' ? 2.6 : 1.8} fill="none" strokeLinecap="round" />
          ))}
        </g>
        {pts.map(([x, y], i) => {
          const r = bodyR * (1 - (i / segs) * (v === 'amphipod' ? 0.25 : 0.55));
          return <ellipse key={i} cx={x} cy={y} rx={(140 / segs) * 0.75} ry={r} fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.2} />;
        })}
        {/* tail fan */}
        <path d={`M${pts[segs - 1][0] + 6},${pts[segs - 1][1]} l18,-12 l2,12 l-2,12z`} fill={shade(p.body, 0.1)} stroke={stroke} strokeWidth={1.1} />
        {(v === 'pistol' || v === 'mantis') && (
          <path className="claw-l" d={`M${pts[0][0] + 6},${pts[0][1] + 10} C${pts[0][0] - 10},${cy + 30} ${pts[0][0] - 30},${cy + 30} ${pts[0][0] - 34},${cy + 18} C${pts[0][0] - 26},${cy + 12} ${pts[0][0] - 12},${cy + 14} ${pts[0][0] + 6},${pts[0][1] + 6}Z`} fill={p.accent ?? shade(p.body, -0.1)} stroke={stroke} strokeWidth={1.2} />
        )}
        {v === 'mantis' && pts.map(([x, y], i) => <ellipse key={'m' + i} cx={x} cy={y - bodyR * 0.4} rx={4} ry={2} fill={i % 2 ? '#ffd23b' : '#e03a7a'} opacity={0.8} />)}
        {v !== 'vent-shrimp' && <Eye x={pts[0][0] - 8} y={pts[0][1] - bodyR * 0.6} r={v === 'krill' ? 4 : 3.4} iris="#1a0f0f" />}
        {v === 'vent-shrimp' && <ellipse cx={pts[1][0]} cy={pts[1][1] - bodyR * 0.6} rx={12} ry={4} fill="#ffe1e1" opacity={0.7} />}
        {v === 'krill' && pts.slice(1, 5).map(([x, y], i) => <circle key={'k' + i} cx={x} cy={y + bodyR * 0.6} r={1.8} fill="#9effe3" className="ph" />)}
      </g>
    ),
  };
}
