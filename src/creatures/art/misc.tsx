import type { AnglerArt, OtherArt, SeahorseArt, ShellArt } from '../../data/schema';
import { BodyGrad, Eye, Glow, RadialGlowDef, outlineOf, rng, shade, wavy, type Ctx, type Rendered } from './util';

/* ============================== SEAHORSES & SEA DRAGONS ============================== */
export function renderSeahorse(a: SeahorseArt, c: Ctx): Rendered {
  const p = a.palette;
  const v = a.variant;
  const id = c.id;
  const stroke = outlineOf(p.body);
  const accent = p.accent ?? shade(p.body, 0.3);
  if (v === 'pipefish') {
    return {
      w: 220,
      h: 60,
      body: (
        <g>
          <path d="M10,30 L40,28 C80,24 160,26 196,30 C160,34 80,36 40,32Z" fill={p.body} stroke={stroke} strokeWidth={1.3} />
          {Array.from({ length: 14 }, (_, i) => (
            <line key={i} x1={44 + i * 11} y1={26} x2={44 + i * 11} y2={34} stroke={stroke} strokeWidth={0.8} opacity={0.6} />
          ))}
          <path d="M196,30 l14,-8 l0,16z" fill={accent} stroke={stroke} />
          <Eye x={36} y={28} r={2.5} />
        </g>
      ),
    };
  }
  const leafy = v === 'leafy' || v === 'weedy';
  const body = 'M60,30 C74,22 86,30 84,44 C82,56 74,62 72,74 C70,92 82,104 80,120 C78,134 66,146 58,150 C50,154 44,148 48,142 C54,136 62,140 64,132 C66,122 56,110 56,96 C56,80 62,70 60,60 C58,52 50,50 46,52 L22,56 C18,56 18,48 22,48 L46,44 C50,38 54,32 60,30Z';
  const leaves = leafy
    ? [
        [70, 34, -30, -18],
        [84, 50, 30, -12],
        [80, 70, 32, 6],
        [60, 82, -30, 0],
        [74, 100, 30, 10],
        [58, 118, -26, 8],
        [72, 132, 26, 16],
        [56, 52, -24, -20],
      ].map(([x, y, dx, dy], i) => (
        <path key={i} className="fx-sway" style={{ transformOrigin: `${x}px ${y}px` }} d={`M${x},${y} C${x + dx * 0.3},${y + dy - 10} ${x + dx * 0.8},${y + dy - 8} ${x + dx},${y + dy} C${x + dx * 0.7},${y + dy + 6} ${x + dx * 0.3},${y + dy + 6} ${x},${y + 2}Z`} fill={accent} stroke={shade(accent, -0.4)} strokeWidth={0.8} opacity={0.9} />
      ))
    : null;
  return {
    w: 130,
    h: 160,
    body: (
      <g>
        <defs>
          <BodyGrad id={id + 'b'} top={shade(p.body, 0.15)} bottom={shade(p.body, -0.15)} angle={0} />
        </defs>
        {leaves}
        <path className="seahorse-fin" style={{ transformOrigin: '82px 92px' }} d="M80,84 q14,6 12,18 q-8,-2 -14,-10z" fill={shade(p.fin ?? p.body, 0.3)} stroke={stroke} strokeWidth={0.8} opacity={0.85} />
        <path d={body} fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.5} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <path key={i} d={`M${60 + (i < 3 ? 12 : 0)},${66 + i * 9} q8,1 14,-2`} stroke={stroke} strokeWidth={0.9} fill="none" opacity={0.55} />
        ))}
        <path d="M60,30 l-2,-8 l6,4 l2,-6 l4,6z" fill={p.body} stroke={stroke} strokeWidth={1} />
        {!leafy && Array.from({ length: 8 }, (_, i) => <circle key={'d' + i} cx={64 + (i % 3) * 4} cy={64 + i * 9} r={1} fill={accent} />)}
        <Eye x={60} y={42} r={4} />
      </g>
    ),
  };
}

/* ============================== ANGLERFISH ============================== */
export function renderAngler(a: AnglerArt, c: Ctx): Rendered {
  const p = a.palette;
  const v = a.variant;
  const id = c.id;
  const stroke = outlineOf(p.body);
  const glow = p.glow ?? '#9dfcff';
  const lure = c.st.lureOn !== false;
  const r = rng(id);

  if (v === 'frogfish' || v === 'monkfish') {
    const flat = v === 'monkfish';
    return {
      w: 200,
      h: 140,
      body: (
        <g>
          <defs>
            <BodyGrad id={id + 'b'} top={p.body} bottom={p.belly ?? shade(p.body, 0.3)} />
          </defs>
          <path d={flat ? 'M20,90 C20,60 80,54 120,64 C150,72 170,84 186,96 C160,104 100,110 60,108 C34,106 20,100 20,90Z' : 'M40,90 C30,50 70,30 110,40 C150,50 160,90 140,110 C120,126 60,126 40,90Z'} fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.6} />
          {Array.from({ length: 22 }, (_, i) => (
            <circle key={i} cx={50 + r() * 100} cy={60 + r() * 50} r={1.5 + r() * 3} fill={p.accent ?? shade(p.body, -0.2)} opacity={0.6} />
          ))}
          <path d={flat ? 'M30,98 Q60,104 90,98' : 'M44,94 Q70,106 96,96'} stroke={stroke} strokeWidth={2} fill="none" />
          <path d="M64,46 q-6,-18 4,-26" stroke={stroke} strokeWidth={1.5} fill="none" />
          <circle cx="68" cy="20" r="4" fill={p.accent ?? '#f1e1b0'} />
          <path className="fx-fin" style={{ transformOrigin: '100px 110px' }} d="M100,110 q10,18 24,16 q-6,-10 -14,-20z" fill={shade(p.body, -0.1)} stroke={stroke} strokeWidth={1.2} />
          <Eye x={70} y={64} r={5} />
        </g>
      ),
    };
  }

  const R = v === 'football' ? 44 : v === 'triplewart' ? 36 : 40;
  const cx = 110;
  const cy = 90;
  return {
    w: 210,
    h: 160,
    body: (
      <g>
        <defs>
          <radialGradient id={id + 'b'} cx="0.4" cy="0.35" r="0.8">
            <stop offset="0" stopColor={shade(p.body, 0.22)} />
            <stop offset="1" stopColor={shade(p.body, -0.25)} />
          </radialGradient>
          <RadialGlowDef id={id + 'g'} color={glow} />
        </defs>
        <g className="fx-tail" style={{ transformOrigin: `${cx + R}px ${cy}px` }}>
          <path d={`M${cx + R - 6},${cy} L${cx + R + 36},${cy - 22} Q${cx + R + 26},${cy} ${cx + R + 36},${cy + 22}Z`} fill={shade(p.body, -0.1)} stroke={stroke} strokeWidth={1.4} />
        </g>
        <path d={`M${cx - R * 1.05},${cy - 4} C${cx - R * 1.1},${cy - R * 1.2} ${cx + R},${cy - R * 1.25} ${cx + R},${cy} C${cx + R},${cy + R * 1.05} ${cx - R * 0.6},${cy + R * 1.05} ${cx - R * 0.95},${cy + R * 0.5}Z`} fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.6} />
        {v === 'triplewart' && [0, 1, 2].map((i) => <circle key={i} cx={cx + 10 + i * 10} cy={cy - R * 0.9 + i * 3} r={4} fill={shade(p.body, 0.2)} stroke={stroke} />)}
        {/* jaws */}
        <path d={`M${cx - R * 1.05},${cy - 4} Q${cx - R * 0.3},${cy + 6} ${cx - R * 0.15},${cy + 2} Q${cx - R * 0.4},${cy + R * 0.6} ${cx - R * 0.95},${cy + R * 0.5}Z`} fill="#160a12" stroke={stroke} strokeWidth={1.2} />
        {Array.from({ length: 6 }, (_, i) => (
          <path key={'u' + i} d={`M${cx - R * 1.0 + i * 7},${cy - 2 + i * 1.2} l2.5,${10 - (i % 2) * 3} l2.5,${-10 + (i % 2) * 3}z`} fill="#f0f4f6" />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <path key={'l' + i} d={`M${cx - R * 0.95 + i * 7},${cy + R * 0.48 - i * 1.6} l2.5,-10 l2.5,10z`} fill="#f0f4f6" />
        ))}
        <path className="fx-fin" style={{ transformOrigin: `${cx + 6}px ${cy + 10}px` }} d={`M${cx + 6},${cy + 10} q12,16 26,14 q-8,-12 -20,-20z`} fill={shade(p.body, -0.05)} stroke={stroke} strokeWidth={1} />
        {/* illicium + esca */}
        <path className="angler-rod" style={{ transformOrigin: `${cx - R * 0.2}px ${cy - R * 0.95}px` }} d={`M${cx - R * 0.2},${cy - R * 0.95} C${cx - R * 0.4},${cy - R * 1.8} ${cx - R * 1.4},${cy - R * 1.9} ${cx - R * 1.55},${cy - R * 1.2}`} stroke={shade(p.body, 0.25)} strokeWidth={2.2} fill="none" />
        <circle cx={cx - R * 1.55} cy={cy - R * 1.15} r={5} fill={lure ? '#e9ffff' : shade(p.body, 0.15)} stroke={stroke} strokeWidth={0.8} />
        <Glow x={cx - R * 1.55} y={cy - R * 1.15} r={20} gid={id + 'g'} on={lure} className="lure big" />
        <Eye x={cx - R * 0.35} y={cy - R * 0.4} r={4} iris="#0a0f18" />
      </g>
    ),
  };
}

/* ============================== SHELLS & SOFT MOLLUSCS ============================== */
export function renderShell(a: ShellArt, c: Ctx): Rendered {
  const p = a.palette;
  const v = a.variant;
  const id = c.id;
  const stroke = outlineOf(p.body);
  const accent = p.accent ?? shade(p.body, -0.3);
  const r = rng(id);

  switch (v) {
    case 'nautilus':
      return {
        w: 180,
        h: 140,
        body: (
          <g>
            <g className="fx-arms" style={{ transformOrigin: '60px 80px' }}>
              {Array.from({ length: 14 }, (_, i) => (
                <path key={i} d={`M60,${70 + i * 2} C${40 - i},${74 + i * 3} ${24 - i},${82 + i * 2} ${10 + (i % 3) * 4},${86 + i * 2.4}`} stroke={shade(p.fin ?? '#e8c9a8', -(i % 2) * 0.1)} strokeWidth={2} fill="none" strokeLinecap="round" />
              ))}
            </g>
            <path d="M54,58 C46,64 46,96 56,104 C62,92 64,72 54,58Z" fill={shade(p.fin ?? '#e8c9a8', -0.15)} stroke={stroke} strokeWidth={1.2} />
            <circle cx="110" cy="70" r="54" fill={p.body} stroke={stroke} strokeWidth={1.8} />
            <clipPath id={id + 'c'}>
              <circle cx="110" cy="70" r="54" />
            </clipPath>
            <g clipPath={`url(#${id}c)`}>
              {Array.from({ length: 9 }, (_, i) => (
                <path key={i} d={`M${170 - i * 6},${10 + i * 6} C${130 - i * 8},${30 + i * 2} ${110 - i * 6},${40} ${90 + i},${20 - i * 2}`} stroke={accent} strokeWidth={7} fill="none" opacity={0.85} />
              ))}
            </g>
            <path d="M110,70 m-20,0 a20,20 0 1,0 40,0 a24,24 0 1,0 -48,0" fill="none" stroke={shade(p.body, -0.25)} strokeWidth={2} />
            <path d="M70,40 Q110,8 150,32" stroke="#fff" strokeOpacity={0.35} strokeWidth={5} fill="none" strokeLinecap="round" />
            <path d="M58,56 C70,48 80,50 84,58" fill={shade(p.fin ?? '#e8c9a8', -0.2)} stroke={stroke} strokeWidth={1} />
            <Eye x={62} y={66} r={5} iris="#1c1c1c" />
          </g>
        ),
      };
    case 'sea-angel':
      return {
        w: 110,
        h: 140,
        body: (
          <g>
            <g className="angel-wings">
              <path className="wing-l" style={{ transformOrigin: '55px 46px' }} d="M52,46 C30,30 10,34 12,46 C16,58 36,56 52,52Z" fill={p.body} fillOpacity={0.55} stroke={shade(p.body, -0.2)} strokeWidth={1} />
              <path className="wing-r" style={{ transformOrigin: '55px 46px' }} d="M58,46 C80,30 100,34 98,46 C94,58 74,56 58,52Z" fill={p.body} fillOpacity={0.55} stroke={shade(p.body, -0.2)} strokeWidth={1} />
            </g>
            <path d="M55,20 C68,20 70,36 66,60 C64,80 62,104 55,124 C48,104 46,80 44,60 C40,36 42,20 55,20Z" fill={p.body} fillOpacity={0.5} stroke={shade(p.body, -0.15)} strokeWidth={1.2} />
            <ellipse cx="55" cy="74" rx="7" ry="16" fill={p.accent ?? '#ff7a3d'} opacity={0.9} />
            <circle cx="55" cy="28" r="5" fill={p.accent ?? '#ff7a3d'} opacity={0.6} />
          </g>
        ),
      };
    case 'sea-butterfly':
      return {
        w: 110,
        h: 110,
        body: (
          <g>
            <g className="angel-wings">
              <path className="wing-l" style={{ transformOrigin: '55px 40px' }} d="M52,40 C30,22 10,26 12,40 C16,52 36,50 52,46Z" fill={p.body} fillOpacity={0.5} stroke={shade(p.body, -0.2)} />
              <path className="wing-r" style={{ transformOrigin: '55px 40px' }} d="M58,40 C80,22 100,26 98,40 C94,52 74,50 58,46Z" fill={p.body} fillOpacity={0.5} stroke={shade(p.body, -0.2)} />
            </g>
            <path d="M44,46 C40,70 50,96 55,100 C60,96 70,70 66,46Z" fill={p.accent ?? '#f4e9d0'} fillOpacity={0.75} stroke={stroke} strokeWidth={1} />
          </g>
        ),
      };
    case 'nudibranch':
      return {
        w: 200,
        h: 100,
        body: (
          <g>
            <path d="M20,70 C20,50 60,42 110,44 C150,46 180,56 190,72 C160,80 60,82 20,70Z" fill={p.body} stroke={stroke} strokeWidth={1.5} />
            {Array.from({ length: 14 }, (_, i) => (
              <path key={i} className="fx-sway" style={{ transformOrigin: `${50 + i * 9}px 48px` }} d={`M${50 + i * 9},48 q-4,-${14 + (i % 3) * 4} 2,-${22 + (i % 3) * 4}`} stroke={i % 2 ? accent : p.fin ?? shade(accent, 0.3)} strokeWidth={5} strokeLinecap="round" fill="none" />
            ))}
            <path d="M22,62 l-8,-16 M30,58 l-2,-18" stroke={accent} strokeWidth={3} strokeLinecap="round" />
            <path d="M24,72 Q100,66 186,72" stroke={p.fin ?? '#fff'} strokeWidth={2} fill="none" opacity={0.8} />
          </g>
        ),
      };
    case 'clam':
    case 'giant-clam':
      return {
        w: 180,
        h: 120,
        body: (
          <g>
            <path d="M14,80 C20,40 60,24 90,24 C120,24 160,40 166,80Z" fill={p.body} stroke={stroke} strokeWidth={1.6} />
            {Array.from({ length: 7 }, (_, i) => (
              <path key={i} d={`M${24 + i * 22},78 Q${30 + i * 20},40 ${90},26`} stroke={shade(p.body, -0.2)} strokeWidth={1.2} fill="none" />
            ))}
            {v === 'giant-clam' ? (
              <path className="clam-mantle" d="M18,80 C30,70 40,90 54,78 C66,68 76,90 90,78 C104,68 114,90 126,78 C140,68 150,90 162,80 C150,96 30,96 18,80Z" fill={accent} stroke={shade(accent, -0.4)} strokeWidth={1.2} />
            ) : (
              <path d="M18,82 Q90,96 162,82" stroke={stroke} strokeWidth={1.4} fill="none" />
            )}
            {v === 'giant-clam' && Array.from({ length: 16 }, (_, i) => <circle key={i} cx={30 + r() * 120} cy={80 + r() * 8} r={1.6} fill={p.glow ?? '#7df2ff'} />)}
            <path d="M14,80 C20,110 160,110 166,80" fill={shade(p.body, -0.08)} stroke={stroke} strokeWidth={1.6} />
          </g>
        ),
      };
    case 'scaly-foot':
    case 'snail':
    case 'conch':
    default: {
      const scaly = v === 'scaly-foot';
      return {
        w: 180,
        h: 120,
        body: (
          <g>
            <path d="M20,96 C30,80 70,78 130,82 C150,84 166,90 170,98 C140,104 50,106 20,96Z" fill={scaly ? '#2b2522' : p.fin ?? shade(p.body, 0.3)} stroke={stroke} strokeWidth={1.4} />
            {scaly &&
              Array.from({ length: 24 }, (_, i) => (
                <path key={i} d={`M${30 + (i % 12) * 11},${88 + Math.floor(i / 12) * 6} q4,-5 8,0 q-4,4 -8,0z`} fill="#4a4038" stroke="#151210" strokeWidth={0.6} />
              ))}
            <path d="M24,92 C14,80 14,70 20,66 M30,90 C26,76 30,68 36,64" stroke={scaly ? '#2b2522' : p.fin ?? shade(p.body, 0.3)} strokeWidth={3} fill="none" strokeLinecap="round" />
            <path d={v === 'conch' ? 'M50,86 C40,50 80,20 120,24 C150,28 160,50 150,70 C140,86 110,92 90,90Z' : 'M56,86 C40,60 60,24 100,24 C140,24 156,56 146,76 C138,90 110,92 90,90Z'} fill={p.body} stroke={stroke} strokeWidth={1.6} />
            <path d="M100,58 m-22,0 a22,22 0 1,0 44,0 a16,16 0 1,0 -32,0 a10,10 0 1,0 20,0" stroke={accent} strokeWidth={3} fill="none" />
            <path d="M70,40 Q100,22 130,34" stroke="#fff" strokeOpacity={0.3} strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        ),
      };
    }
  }
}

/* ============================== OTHER INVERTEBRATES & ORGANISMS ============================== */
export function renderOther(a: OtherArt, c: Ctx): Rendered {
  const p = a.palette;
  const v = a.variant;
  const id = c.id;
  const stroke = outlineOf(p.body);
  const accent = p.accent ?? shade(p.body, 0.35);
  const r = rng(id);
  const glow = p.glow ?? '#7ef0ff';
  const defs = (
    <defs>
      <BodyGrad id={id + 'b'} top={shade(p.body, 0.15)} bottom={shade(p.body, -0.15)} />
      <RadialGlowDef id={id + 'g'} color={glow} />
    </defs>
  );

  switch (v) {
    case 'starfish':
    case 'brittle-star': {
      const brittle = v === 'brittle-star';
      const arms = Array.from({ length: 5 }, (_, i) => {
        const ang = -Math.PI / 2 + (i * Math.PI * 2) / 5;
        const ex = 70 + Math.cos(ang) * 60;
        const ey = 70 + Math.sin(ang) * 60;
        if (brittle) {
          const mx = 70 + Math.cos(ang + 0.3) * 35;
          const my = 70 + Math.sin(ang + 0.3) * 35;
          return <path key={i} d={`M70,70 Q${mx},${my} ${ex},${ey}`} stroke={p.body} strokeWidth={5} strokeLinecap="round" fill="none" className="fx-sway" style={{ transformOrigin: '70px 70px' }} />;
        }
        const pa = ang - 0.32;
        const pb = ang + 0.32;
        return `${70 + Math.cos(pa) * 18},${70 + Math.sin(pa) * 18} ${ex},${ey} ${70 + Math.cos(pb) * 18},${70 + Math.sin(pb) * 18}`;
      });
      return {
        w: 140,
        h: 140,
        body: brittle ? (
          <g>
            {arms}
            <circle cx="70" cy="70" r="14" fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.3} />
            {defs}
          </g>
        ) : (
          <g>
            {defs}
            <polygon points={(arms as string[]).join(' ')} fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.6} strokeLinejoin="round" />
            {Array.from({ length: 30 }, (_, i) => (
              <circle key={i} cx={40 + r() * 60} cy={30 + r() * 70} r={1.6} fill={accent} opacity={0.8} />
            ))}
          </g>
        ),
      };
    }
    case 'urchin':
      return {
        w: 130,
        h: 120,
        body: (
          <g>
            {defs}
            {Array.from({ length: 36 }, (_, i) => {
              const ang = Math.PI + (i / 35) * Math.PI;
              return <line key={i} x1={65} y1={80} x2={65 + Math.cos(ang) * 58} y2={80 + Math.sin(ang) * 58} stroke={shade(p.body, i % 2 ? 0.1 : -0.1)} strokeWidth={2} strokeLinecap="round" />;
            })}
            <ellipse cx="65" cy="82" rx="34" ry="24" fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.4} />
          </g>
        ),
      };
    case 'sea-cucumber':
    case 'sea-pig': {
      const pig = v === 'sea-pig';
      return {
        w: 200,
        h: 120,
        body: (
          <g opacity={a.translucent ? 0.8 : 1}>
            {defs}
            {pig &&
              [0, 1, 2, 3, 4, 5].map((i) => (
                <path key={i} d={`M${50 + i * 20},94 q-2,10 2,16`} stroke={shade(p.body, -0.1)} strokeWidth={6} strokeLinecap="round" fill="none" className="fx-legs" />
              ))}
            <path d="M20,80 C20,56 60,48 110,50 C160,52 184,64 184,80 C184,96 150,100 100,100 C50,100 20,98 20,80Z" fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.5} />
            {pig ? (
              <>
                <path className="fx-sway" style={{ transformOrigin: '60px 52px' }} d="M60,52 q-6,-22 -16,-28 M74,50 q0,-24 -6,-34 M88,50 q6,-20 2,-30" stroke={shade(p.body, -0.05)} strokeWidth={5} strokeLinecap="round" fill="none" />
                {Array.from({ length: 10 }, (_, i) => (
                  <path key={'t' + i} d={`M${18 + (i % 5) * 2},${70 + i * 2} l-8,${(i % 3) - 1}`} stroke={shade(p.body, -0.1)} strokeWidth={2} strokeLinecap="round" />
                ))}
              </>
            ) : (
              Array.from({ length: 16 }, (_, i) => <circle key={i} cx={34 + i * 9} cy={58 + (i % 2) * 4} r={2.6} fill={accent} opacity={0.8} />)
            )}
            {a.glow && Array.from({ length: 6 }, (_, i) => <Glow key={'g' + i} x={40 + i * 24} y={70 + (i % 2) * 10} r={8} gid={id + 'g'} className="ph" />)}
            <path d="M40,62 Q100,48 160,62" stroke="#fff" strokeOpacity={0.3} strokeWidth={4} fill="none" strokeLinecap="round" />
            <circle cx="28" cy="74" r="2" fill="#2a1a1a" />
          </g>
        ),
      };
    }
    case 'coral':
    case 'sea-pen':
    case 'kelp': {
      const branches: JSX.Element[] = [];
      const grow = (x: number, y: number, ang: number, len: number, depth: number) => {
        if (depth === 0 || len < 6) return;
        const ex = x + Math.cos(ang) * len;
        const ey = y + Math.sin(ang) * len;
        branches.push(<line key={branches.length} x1={x} y1={y} x2={ex} y2={ey} stroke={depth > 2 ? shade(p.body, -0.1) : p.body} strokeWidth={depth * 2.2} strokeLinecap="round" />);
        if (v === 'coral' && depth <= 2) branches.push(<circle key={branches.length} cx={ex} cy={ey} r={3} fill={accent} />);
        grow(ex, ey, ang - 0.45 - r() * 0.2, len * 0.75, depth - 1);
        grow(ex, ey, ang + 0.45 + r() * 0.2, len * 0.75, depth - 1);
      };
      if (v === 'kelp')
        return {
          w: 100,
          h: 240,
          body: (
            <g className="fx-sway" style={{ transformOrigin: '50px 240px' }}>
              <path d="M50,240 C40,180 60,120 46,60 C40,30 50,10 54,4" stroke={shade(p.body, -0.2)} strokeWidth={4} fill="none" />
              {Array.from({ length: 10 }, (_, i) => (
                <path key={i} d={`M${48 + Math.sin(i) * 4},${220 - i * 21} q${i % 2 ? 26 : -26},-10 ${i % 2 ? 36 : -36},-26 q${i % 2 ? -18 : 18},4 ${i % 2 ? -36 : 36},26z`} fill={p.body} stroke={shade(p.body, -0.3)} strokeWidth={1} opacity={0.92} />
              ))}
              {[0, 1, 2, 3].map((i) => <circle key={'b' + i} cx={48 + (i % 2 ? 6 : -6)} cy={200 - i * 44} r={4} fill={accent} />)}
            </g>
          ),
        };
      if (v === 'sea-pen')
        return {
          w: 80,
          h: 180,
          body: (
            <g className="fx-sway" style={{ transformOrigin: '40px 176px' }}>
              {defs}
              <path d="M40,176 L40,20" stroke={shade(p.body, -0.2)} strokeWidth={4} />
              {Array.from({ length: 14 }, (_, i) => (
                <path key={i} d={`M40,${30 + i * 9} q-16,-4 -24,4 M40,${30 + i * 9} q16,-4 24,4`} stroke={p.body} strokeWidth={4} fill="none" strokeLinecap="round" />
              ))}
              {a.glow && Array.from({ length: 5 }, (_, i) => <Glow key={i} x={40} y={40 + i * 24} r={10} gid={id + 'g'} className="ph" />)}
            </g>
          ),
        };
      grow(80, 150, -Math.PI / 2, 40, 5);
      return {
        w: 160,
        h: 160,
        body: (
          <g>
            {defs}
            {branches}
          </g>
        ),
      };
    }
    case 'tube-worm':
      return {
        w: 140,
        h: 180,
        body: (
          <g>
            {[0, 1, 2, 3, 4].map((i) => {
              const x = 30 + i * 20;
              const top = 40 + (i % 2) * 16;
              return (
                <g key={i}>
                  <path d={`M${x},178 C${x - 4},130 ${x + 4},90 ${x},${top + 10}`} stroke={p.body} strokeWidth={11} fill="none" strokeLinecap="round" />
                  <path d={`M${x},178 C${x - 4},130 ${x + 4},90 ${x},${top + 10}`} stroke={shade(p.body, -0.2)} strokeWidth={11} strokeDasharray="1 9" fill="none" />
                  <path className="fx-sway" style={{ transformOrigin: `${x}px ${top + 10}px` }} d={`M${x - 8},${top + 8} C${x - 10},${top - 16} ${x + 10},${top - 16} ${x + 8},${top + 8}Z`} fill={accent} stroke={shade(accent, -0.4)} strokeWidth={1} />
                </g>
              );
            })}
          </g>
        ),
      };
    case 'sponge':
      return {
        w: 120,
        h: 170,
        body: (
          <g opacity={0.92}>
            {defs}
            <path d="M40,166 C30,120 26,60 36,20 C50,12 70,12 84,20 C94,60 90,120 80,166Z" fill={p.body} fillOpacity={0.55} stroke={stroke} strokeWidth={1.4} />
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={`M${34 + i},${30 + i * 17} L${86 - i},${30 + i * 17}`} stroke={accent} strokeWidth={1} opacity={0.8} />
            ))}
            {Array.from({ length: 6 }, (_, i) => (
              <path key={'v' + i} d={`M${42 + i * 7},20 Q${40 + i * 8},90 ${44 + i * 6},166`} stroke={accent} strokeWidth={1} fill="none" opacity={0.8} />
            ))}
            <path d="M38,20 q22,-14 46,0" stroke={accent} strokeWidth={4} fill="none" />
          </g>
        ),
      };
    case 'sea-lily':
      return {
        w: 120,
        h: 200,
        body: (
          <g className="fx-sway" style={{ transformOrigin: '60px 198px' }}>
            <path d="M60,198 C58,150 62,100 60,70" stroke={shade(p.body, -0.15)} strokeWidth={4} fill="none" />
            {Array.from({ length: 10 }, (_, i) => (
              <circle key={i} cx={60} cy={190 - i * 12} r={2.4} fill={shade(p.body, -0.1)} />
            ))}
            {Array.from({ length: 10 }, (_, i) => {
              const dx = (i - 4.5) * 9;
              return <path key={'a' + i} d={`M60,70 C${60 + dx * 0.6},40 ${60 + dx * 1.3},24 ${60 + dx * 1.1},${10 + Math.abs(dx) * 0.3}`} stroke={p.body} strokeWidth={2.4} fill="none" strokeDasharray="2 1" />;
            })}
            <ellipse cx="60" cy="72" rx="8" ry="6" fill={p.body} stroke={stroke} />
          </g>
        ),
      };
    case 'anemone':
      return {
        w: 140,
        h: 150,
        body: (
          <g>
            {defs}
            {Array.from({ length: 18 }, (_, i) => {
              const dx = (i - 8.5) * 6;
              return <path key={i} className="fx-sway" style={{ transformOrigin: `${70 + dx * 0.5}px 70px` }} d={`M${70 + dx * 0.5},70 C${70 + dx},40 ${70 + dx * 1.6},30 ${70 + dx * 1.8},${20 + Math.abs(dx) * 0.4}`} stroke={i % 2 ? accent : shade(accent, 0.2)} strokeWidth={5} strokeLinecap="round" fill="none" />;
            })}
            <path d="M40,146 C40,110 44,80 50,70 L90,70 C96,80 100,110 100,146Z" fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.4} />
            <ellipse cx="70" cy="70" rx="22" ry="6" fill={shade(p.body, -0.2)} />
          </g>
        ),
      };
    case 'xenophyophore':
      return {
        w: 130,
        h: 110,
        body: (
          <g>
            {defs}
            <path d="M14,100 C10,70 20,40 40,30 C50,16 74,14 86,26 C110,30 122,60 116,100Z" fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.4} />
            {Array.from({ length: 18 }, (_, i) => (
              <path key={i} d={`M${24 + r() * 80},${40 + r() * 54} q${4 - r() * 8},-6 ${6 + r() * 6},0`} stroke={shade(p.body, -0.25)} strokeWidth={1.4} fill="none" />
            ))}
          </g>
        ),
      };
    case 'acorn-worm':
    case 'bristle-worm': {
      const bristle = v === 'bristle-worm';
      return {
        w: 220,
        h: 80,
        body: (
          <g className="fx-undulate">
            {defs}
            {bristle &&
              Array.from({ length: 22 }, (_, i) => (
                <path key={i} d={`M${40 + i * 7},${40 + Math.sin(i * 0.6) * 6} l-2,-12 M${40 + i * 7},${40 + Math.sin(i * 0.6) * 6} l-2,12`} stroke={accent} strokeWidth={1.4} />
              ))}
            <path d={`M30,40 ${Array.from({ length: 12 }, (_, i) => `Q${40 + i * 15},${40 + (i % 2 ? 10 : -10)} ${48 + i * 15},40`).join(' ')}`} stroke={p.body} strokeWidth={bristle ? 9 : 12} strokeLinecap="round" fill="none" />
            {!bristle && <ellipse cx="26" cy="40" rx="12" ry="9" fill={accent} stroke={stroke} strokeWidth={1} />}
            {bristle && <path d="M30,40 l-10,-8 M30,40 l-10,8" stroke={accent} strokeWidth={2} />}
          </g>
        ),
      };
    }
    case 'tunicate':
      return {
        w: 110,
        h: 140,
        body: (
          <g>
            <path d="M30,136 C20,90 30,40 55,30 C80,40 90,90 80,136Z" fill={p.body} fillOpacity={0.6} stroke={stroke} strokeWidth={1.3} />
            <circle cx="55" cy="34" r="8" fill="none" stroke={accent} strokeWidth={3} />
            <circle cx="70" cy="64" r="6" fill="none" stroke={accent} strokeWidth={3} />
          </g>
        ),
      };
    case 'diatom':
    case 'plankton':
    default: {
      const diatom = v === 'diatom';
      return {
        w: 110,
        h: 110,
        body: (
          <g>
            {defs}
            {diatom ? (
              <g>
                {[0, 1, 2].map((i) => (
                  <g key={i} transform={`rotate(${i * 60} 55 55)`}>
                    <ellipse cx="55" cy="55" rx="44" ry="12" fill={p.body} fillOpacity={0.5} stroke={shade(p.body, -0.3)} strokeWidth={1} />
                    {Array.from({ length: 9 }, (_, k) => (
                      <line key={k} x1={18 + k * 9} y1={48} x2={18 + k * 9} y2={62} stroke={shade(p.body, -0.25)} strokeWidth={0.8} />
                    ))}
                  </g>
                ))}
                <circle cx="55" cy="55" r="8" fill={accent} />
              </g>
            ) : (
              <g>
                {Array.from({ length: 16 }, (_, i) => {
                  const ang = (i / 16) * Math.PI * 2;
                  return <line key={i} x1={55} y1={55} x2={55 + Math.cos(ang) * 48} y2={55 + Math.sin(ang) * 48} stroke={accent} strokeWidth={1.2} />;
                })}
                <circle cx="55" cy="55" r="20" fill={p.body} fillOpacity={0.7} stroke={stroke} strokeWidth={1.2} />
                <circle cx="55" cy="55" r="9" fill={shade(p.body, -0.25)} />
                {a.glow && <Glow x={55} y={55} r={30} gid={id + 'g'} className="ph" />}
              </g>
            )}
          </g>
        ),
      };
    }
  }
}

// keep wavy referenced for tree-shaking friendliness in other modules
export const _w = wavy;
