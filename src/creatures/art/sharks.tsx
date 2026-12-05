import type { EelArt, RayArt, SharkArt } from '../../data/schema';
import { BodyGrad, Eye, Glow, RadialGlowDef, outlineOf, rng, shade, type Ctx, type Rendered } from './util';

/* ============================== SHARKS ============================== */
export function renderShark(a: SharkArt, c: Ctx): Rendered {
  const p = a.palette;
  const v = a.variant;
  const id = c.id;
  const stroke = outlineOf(p.body);
  const belly = p.belly ?? shade(p.body, 0.6);
  const fin = p.fin ?? p.body;
  const accent = p.accent ?? shade(p.body, -0.35);
  const r = rng(id);
  const W = v === 'frilled' ? 260 : 250;
  const H = v === 'whale-shark' || v === 'megamouth' ? 120 : 110;
  const cy = 62;
  const stubby = v === 'greenland' || v === 'sixgill' || v === 'megamouth' || v === 'cookiecutter';
  const bh = v === 'frilled' ? 22 : v === 'cookiecutter' ? 24 : stubby ? 44 : v === 'whale-shark' ? 46 : 38;
  const t = bh / 2;
  const nose = v === 'goblin' ? 12 : 18;
  const x1 = 205;
  const head =
    v === 'whale-shark' || v === 'megamouth'
      ? `M${nose},${cy - 2} C${nose},${cy - t * 1.05} ${nose + 30},${cy - t * 1.15} ${nose + 70},${cy - t * 1.05}`
      : v === 'goblin'
        ? `M${nose},${cy - 4} L${nose + 26},${cy - t * 0.85} C${nose + 50},${cy - t * 1.15} ${nose + 70},${cy - t * 1.1} ${nose + 80},${cy - t * 1.05}`
        : `M${nose},${cy + 2} C${nose + 6},${cy - t * 0.9} ${nose + 40},${cy - t * 1.15} ${nose + 75},${cy - t * 1.05}`;
  const body = `${head} C${nose + 120},${cy - t * 0.9} ${x1 - 30},${cy - t * 0.45} ${x1},${cy - t * 0.22} L${x1},${cy + t * 0.18} C${x1 - 30},${cy + t * 0.4} ${nose + 120},${cy + t * 0.95} ${nose + 70},${cy + t} C${nose + 40},${cy + t} ${nose + 10},${cy + t * 0.6} ${nose},${cy + 2}Z`;
  const T = stubby ? t * 1.2 : t * 1.6;
  const tail =
    v === 'frilled' || v === 'greenland' || v === 'sixgill' || v === 'goblin'
      ? `M${x1 - 4},${cy - t * 0.2} C${x1 + 20},${cy - t * 0.5} ${x1 + 40},${cy - T * 0.6} ${x1 + 48},${cy - T * 0.55} C${x1 + 42},${cy} ${x1 + 26},${cy + t * 0.5} ${x1 - 4},${cy + t * 0.2}Z`
      : `M${x1 - 4},${cy - t * 0.2} C${x1 + 10},${cy - T * 0.6} ${x1 + 26},${cy - T * 1.1} ${x1 + 40},${cy - T * 1.35} C${x1 + 34},${cy - T * 0.4} ${x1 + 30},${cy} ${x1 + 34},${cy + T * 0.7} C${x1 + 20},${cy + T * 0.4} ${x1 + 8},${cy + t * 0.3} ${x1 - 4},${cy + t * 0.2}Z`;
  const dorsalX = v === 'sixgill' ? 140 : v === 'frilled' ? 160 : 92;
  const dh = v === 'greenland' ? t * 0.5 : v === 'goblin' ? t * 0.6 : v === 'frilled' ? t * 0.7 : t * 1.25;
  const dorsal = `M${dorsalX},${cy - t * 0.95 + 1} C${dorsalX + 8},${cy - t - dh * 0.6} ${dorsalX + 16},${cy - t - dh} ${dorsalX + 24},${cy - t - dh} C${dorsalX + 24},${cy - t - dh * 0.4} ${dorsalX + 30},${cy - t * 0.7} ${dorsalX + 40},${cy - t * 0.6}Z`;
  const pec = `M${nose + 66},${cy + t * 0.6} C${nose + 74},${cy + t + 10} ${nose + 82},${cy + t + 20} ${nose + 96},${cy + t + 26} C${nose + 92},${cy + t + 8} ${nose + 90},${cy + t * 0.7} ${nose + 86},${cy + t * 0.5}Z`;
  const gills = Array.from({ length: v === 'sixgill' ? 6 : 5 }, (_, i) => {
    const gx = nose + 46 + i * 5;
    return v === 'frilled' ? (
      <path key={i} d={`M${gx},${cy - t * 0.8} q-5,${t * 0.8} 0,${t * 1.6}`} stroke={shade(p.body, 0.4)} strokeWidth={2.5} fill="none" />
    ) : (
      <path key={i} d={`M${gx},${cy - t * 0.45} q3,${t * 0.45} 0,${t * 0.9}`} stroke={shade(p.body, -0.35)} strokeWidth={1.1} fill="none" />
    );
  });
  const spots: JSX.Element[] = [];
  if (v === 'whale-shark')
    for (let i = 0; i < 40; i++)
      spots.push(<circle key={i} cx={nose + 20 + r() * 170} cy={cy - t * 0.9 + r() * t * 1.2} r={1.4 + r() * 1.4} fill="#eef6ff" opacity={0.85} />);
  if (v === 'tiger')
    for (let i = 0; i < 9; i++) spots.push(<path key={i} d={`M${nose + 70 + i * 13},${cy - t} q4,${t * 0.5} -1,${t * 0.9}`} stroke={accent} strokeWidth={3} fill="none" opacity={0.6} />);
  if (v === 'whale-shark')
    for (let i = 0; i < 3; i++) spots.push(<path key={'r' + i} d={`M${nose + 60},${cy - t * 0.6 + i * 6} L${x1 - 10},${cy - t * 0.15 + i * 2}`} stroke={shade(p.body, 0.2)} strokeWidth={1} opacity={0.6} />);

  const mouthOpen = c.st.teeth;
  const mouth =
    v === 'whale-shark' || v === 'megamouth' ? (
      <path d={`M${nose + 1},${cy + 3} Q${nose + 18},${cy + 7} ${nose + 28},${cy + 4}`} stroke={stroke} strokeWidth={2} fill="none" />
    ) : v === 'goblin' ? (
      <g>
        <path d={`M${nose + 20},${cy + 2} L${nose + 44},${cy + t * 0.5} L${nose + 22},${cy + t * 0.9}Z`} fill="#a64d5c" stroke={stroke} strokeWidth={1} />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${nose + 24 + i * 5},${cy + 4} l1.5,5 l1.5,-5`} fill="#fff" />
        ))}
      </g>
    ) : mouthOpen ? (
      <g className="jaw-open">
        <path d={`M${nose + 14},${cy + 4} Q${nose + 26},${cy + t * 1.05} ${nose + 44},${cy + t * 0.62} L${nose + 44},${cy + 6} Z`} fill="#7b2737" stroke={stroke} strokeWidth={1.2} />
        {Array.from({ length: 7 }, (_, i) => (
          <path key={'u' + i} d={`M${nose + 16 + i * 4},${cy + 5} l2,6 l2,-6z`} fill="#fff" stroke="#ccc" strokeWidth={0.3} />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <path key={'l' + i} d={`M${nose + 20 + i * 4},${cy + t * 0.82} l2,-5 l2,5z`} fill="#fff" stroke="#ccc" strokeWidth={0.3} />
        ))}
      </g>
    ) : (
      <path d={`M${nose + 14},${cy + t * 0.4} Q${nose + 26},${cy + t * 0.62} ${nose + 40},${cy + t * 0.5}`} stroke={stroke} strokeWidth={1.6} fill="none" strokeLinecap="round" />
    );

  const glows =
    (v === 'lantern' || v === 'cookiecutter') &&
    Array.from({ length: 10 }, (_, i) => <Glow key={i} x={nose + 40 + i * 15} y={cy + t * 0.75} r={6} gid={id + 'g'} className="ph" />);

  return {
    w: W,
    h: H,
    body: (
      <g>
        <defs>
          <BodyGrad id={id + 'b'} top={p.body} bottom={belly} />
          <RadialGlowDef id={id + 'g'} color={p.glow ?? '#59e0ff'} />
        </defs>
        <path d={dorsal} fill={fin} stroke={stroke} strokeWidth={1.4} />
        <path d={`M${x1 - 30},${cy - t * 0.4} l6,-${t * 0.4} l6,${t * 0.32}z`} fill={fin} stroke={stroke} strokeWidth={1} />
        <g className="fx-tail" style={{ transformOrigin: `${x1}px ${cy}px` }}>
          <path d={tail} fill={fin} stroke={stroke} strokeWidth={1.5} />
        </g>
        <path d={body} fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.6} />
        {spots}
        {v === 'reef' && <path d={dorsal} fill="none" />}
        {v === 'reef' && <path d={`M${dorsalX + 14},${cy - t - dh * 0.8} l10,0 l0,6z`} fill="#111" />}
        {v === 'cookiecutter' && <path d={`M${nose + 44},${cy - t * 0.9} q-4,${t} 0,${t * 1.8}`} stroke="#222" strokeWidth={6} fill="none" opacity={0.6} />}
        {gills}
        <path d={`M${nose + 30},${cy - t * 0.5} Q${nose + 100},${cy - t * 0.95} ${x1 - 20},${cy - t * 0.3}`} stroke="#fff" strokeOpacity={0.22} strokeWidth={3} fill="none" strokeLinecap="round" />
        <path className="fx-fin" style={{ transformOrigin: `${nose + 70}px ${cy + t * 0.6}px` }} d={pec} fill={shade(fin, -0.05)} stroke={stroke} strokeWidth={1.3} />
        {glows}
        {mouth}
        {v === 'hammerhead' && (
          <g>
            <path d={`M${nose + 2},${cy - t * 0.7} L${nose + 30},${cy - t * 0.85} L${nose + 30},${cy - t * 0.25} L${nose - 2},${cy - t * 0.1} Z`} fill={shade(p.body, 0.08)} stroke={stroke} strokeWidth={1.3} />
            <Eye x={nose + 3} y={cy - t * 0.4} r={3} />
          </g>
        )}
        {v !== 'hammerhead' && <Eye x={nose + (v === 'goblin' ? 34 : v === 'whale-shark' ? 18 : 26)} y={cy - t * 0.25} r={v === 'greenland' ? 2.8 : v === 'lantern' ? 5 : 3.6} iris={v === 'lantern' ? '#0a2a2a' : undefined} />}
      </g>
    ),
  };
}

/* ============================== RAYS (top view) ============================== */
export function renderRay(a: RayArt, c: Ctx): Rendered {
  const p = a.palette;
  const v = a.variant;
  const id = c.id;
  const stroke = outlineOf(p.body);
  const accent = p.accent ?? shade(p.body, 0.5);
  const r = rng(id);
  const W = 220;
  const H = 160;
  const cx = 110;
  const cy = 72;
  const span = v === 'manta' ? 100 : v === 'eagle' ? 90 : 70;
  const wing = `M${cx - 18},${cy - 34} C${cx - 40},${cy - 26} ${cx - span + 10},${cy - 10} ${cx - span},${cy + 10} C${cx - span + 30},${cy + 14} ${cx - 34},${cy + 30} ${cx - 10},${cy + 44} L${cx + 10},${cy + 44} C${cx + 34},${cy + 30} ${cx + span - 30},${cy + 14} ${cx + span},${cy + 10} C${cx + span - 10},${cy - 10} ${cx + 40},${cy - 26} ${cx + 18},${cy - 34} C${cx + 8},${cy - 40} ${cx - 8},${cy - 40} ${cx - 18},${cy - 34}Z`;
  const disc = `M${cx},${cy - 44} C${cx + 40},${cy - 40} ${cx + span},${cy} ${cx + span * 0.9},${cy + 10} C${cx + 40},${cy + 40} ${cx + 10},${cy + 46} ${cx},${cy + 48} C${cx - 10},${cy + 46} ${cx - 40},${cy + 40} ${cx - span * 0.9},${cy + 10} C${cx - span},${cy} ${cx - 40},${cy - 40} ${cx},${cy - 44}Z`;
  const shape = v === 'stingray' || v === 'skate' ? disc : wing;
  return {
    w: W,
    h: H,
    body: (
      <g>
        <defs>
          <radialGradient id={id + 'b'} cx="0.5" cy="0.35" r="0.7">
            <stop offset="0" stopColor={shade(p.body, 0.18)} />
            <stop offset="1" stopColor={shade(p.body, -0.15)} />
          </radialGradient>
        </defs>
        <path d={`M${cx},${cy + 40} Q${cx + 4},${cy + 80} ${cx + (v === 'manta' ? 2 : 6)},${cy + (v === 'manta' ? 70 : 110)}`} stroke={shade(p.body, -0.2)} strokeWidth={v === 'manta' ? 3 : 2.5} fill="none" className="fx-whip" />
        <g className="ray-wings">
          <path d={shape} fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.6} />
        </g>
        {v === 'manta' && (
          <g>
            <path d={`M${cx - 18},${cy - 34} q-6,-12 2,-20 q4,8 6,18z M${cx + 18},${cy - 34} q6,-12 -2,-20 q-4,8 -6,18z`} fill={shade(p.body, -0.1)} stroke={stroke} strokeWidth={1.2} />
            <path d={`M${cx - span + 18},${cy + 8} C${cx - 40},${cy - 6} ${cx - 20},${cy - 20} ${cx - 14},${cy - 28}`} stroke={accent} strokeWidth={5} opacity={0.55} fill="none" strokeLinecap="round" />
            <path d={`M${cx + span - 18},${cy + 8} C${cx + 40},${cy - 6} ${cx + 20},${cy - 20} ${cx + 14},${cy - 28}`} stroke={accent} strokeWidth={5} opacity={0.55} fill="none" strokeLinecap="round" />
          </g>
        )}
        {(v === 'eagle' || v === 'stingray' || v === 'skate') &&
          Array.from({ length: v === 'eagle' ? 30 : 12 }, (_, i) => (
            <circle key={i} cx={cx - span * 0.6 + r() * span * 1.2} cy={cy - 20 + r() * 50} r={1.5 + r() * 2} fill={accent} opacity={0.8} />
          ))}
        <Eye x={cx - 14} y={cy - 28} r={3} />
        <Eye x={cx + 14} y={cy - 28} r={3} />
      </g>
    ),
  };
}

/* ============================== EELS & RIBBONS ============================== */
export function renderEel(a: EelArt, c: Ctx): Rendered {
  const p = a.palette;
  const v = a.variant;
  const id = c.id;
  const stroke = outlineOf(p.body);
  const accent = p.accent ?? '#e2343b';
  const r = rng(id);

  if (v === 'garden') {
    return {
      w: 60,
      h: 160,
      body: (
        <g>
          <path className="fx-sway" style={{ transformOrigin: '30px 150px' }} d="M30,150 C28,110 40,80 34,50 C30,30 24,22 18,18" stroke={p.body} strokeWidth={9} fill="none" strokeLinecap="round" />
          {Array.from({ length: 10 }, (_, i) => (
            <circle key={i} cx={30 + Math.sin(i) * 2} cy={140 - i * 12} r={1.4} fill={p.accent ?? '#fff'} />
          ))}
          <Eye x={18} y={18} r={3.5} />
          <ellipse cx={30} cy={152} rx={20} ry={5} fill="#d7c39a" opacity={0.6} />
        </g>
      ),
    };
  }

  const W = v === 'oarfish' ? 340 : 280;
  const H = v === 'gulper' ? 120 : 90;
  const cy = v === 'gulper' ? 56 : 46;
  const th = v === 'oarfish' ? 13 : v === 'moray' ? 15 : v === 'dragonfish' ? 9 : v === 'wolf' ? 13 : 7;
  // sinuous centerline
  const pts: [number, number][] = [];
  const N = 14;
  for (let i = 0; i <= N; i++) {
    const x = 26 + (i / N) * (W - 50);
    const y = cy + Math.sin(i * 0.8) * (v === 'oarfish' ? 9 : 7) * (i / N);
    pts.push([x, y]);
  }
  const thick = (i: number) => th * (1 - Math.pow(i / N, 1.6) * 0.85);
  const top = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${(y - thick(i)).toFixed(1)}`).join(' ');
  const bottom = pts
    .slice()
    .reverse()
    .map(([x, y], j) => `L${x.toFixed(1)},${(y + thick(N - j)).toFixed(1)}`)
    .join(' ');
  const bodyD = `${top} ${bottom} Z`;
  const fin = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${(y - thick(i) - (v === 'oarfish' ? 7 : 4)).toFixed(1)}`).join(' ');

  const head =
    v === 'gulper' ? (
      <g>
        <path d={`M30,${cy - 6} L-2,${cy - 38} Q-6,${cy} -2,${cy + 38} L30,${cy + 6}Z`} fill={shade(p.body, 0.08)} stroke={stroke} strokeWidth={1.4} />
        <Eye x={28} y={cy - 8} r={2.5} />
      </g>
    ) : v === 'moray' ? (
      <g>
        <path d={`M12,${cy - 4} Q20,${cy - th - 6} 44,${cy - th - 2} L44,${cy + th} Q20,${cy + th + 2} 12,${cy + 6}Z`} fill={p.body} stroke={stroke} strokeWidth={1.4} />
        <path d={`M14,${cy + 2} L34,${cy + 2}`} stroke="#3a1a1a" strokeWidth={2} />
        <Eye x={28} y={cy - 7} r={3.4} />
      </g>
    ) : v === 'dragonfish' ? (
      <g>
        <path d={`M14,${cy} L40,${cy - th - 2} L44,${cy + th} Z`} fill={p.body} stroke={stroke} strokeWidth={1.2} />
        <path d={`M16,${cy + 2} L36,${cy + 5}`} stroke="#000" strokeWidth={1.4} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${20 + i * 6},${cy + 2} l1.5,${i % 2 ? -5 : 6} l1.5,${i % 2 ? 5 : -6}`} fill="#eee" />
        ))}
        <path d={`M28,${cy + th} q-4,24 -14,32`} stroke={shade(p.body, 0.3)} strokeWidth={1.2} fill="none" />
        <Glow x={14} y={cy + th + 32} r={7} gid={id + 'g'} className="lure" />
        <Glow x={34} y={cy - 1} r={5} gid={id + 'r'} />
        <Eye x={28} y={cy - 4} r={3} iris="#121820" />
      </g>
    ) : (
      <g>
        <path d={`M10,${cy} Q14,${cy - th} 40,${cy - th}  L40,${cy + th} Q14,${cy + th} 10,${cy}Z`} fill={p.body} stroke={stroke} strokeWidth={1.3} />
        <Eye x={24} y={cy - th * 0.35} r={v === 'oarfish' ? 4.5 : 3.6} />
        <path d={`M12,${cy + 3} q5,3 10,1`} stroke={stroke} strokeWidth={1.3} fill="none" />
      </g>
    );

  return {
    w: W,
    h: H,
    body: (
      <g>
        <defs>
          <BodyGrad id={id + 'b'} top={p.body} bottom={p.belly ?? shade(p.body, 0.35)} />
          <RadialGlowDef id={id + 'g'} color={p.glow ?? '#ff4d9a'} />
          <RadialGlowDef id={id + 'r'} color="#ff2f4a" />
        </defs>
        <g className="fx-undulate">
          <path d={fin} stroke={v === 'oarfish' ? accent : shade(p.body, -0.15)} strokeWidth={v === 'oarfish' ? 6 : 3} fill="none" strokeLinejoin="round" opacity={0.9} />
          <path d={bodyD} fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.3} strokeLinejoin="round" />
          {v === 'oarfish' &&
            Array.from({ length: 22 }, (_, i) => (
              <circle key={i} cx={60 + i * 11} cy={pts[Math.min(N, Math.round(((60 + i * 11 - 26) / (W - 50)) * N))][1] - 2 + r() * 6} r={1.3} fill="#3a4d66" opacity={0.6} />
            ))}
          {v === 'moray' &&
            Array.from({ length: 34 }, (_, i) => (
              <circle key={i} cx={46 + r() * (W - 110)} cy={cy - 8 + r() * 16} r={1.4 + r() * 1.6} fill={accent} opacity={0.75} />
            ))}
          {v === 'dragonfish' && Array.from({ length: 10 }, (_, i) => <Glow key={i} x={50 + i * 18} y={pts[Math.min(N, i + 2)][1] + 5} r={3} gid={id + 'g'} className="ph" />)}
          {v === 'gulper' && <Glow x={W - 22} y={pts[N][1]} r={8} gid={id + 'g'} className="lure" />}
        </g>
        {v === 'oarfish' && (
          <g>
            {Array.from({ length: 6 }, (_, i) => (
              <path key={i} className="fx-sway" style={{ transformOrigin: `${36 + i * 3}px ${cy - th}px` }} d={`M${36 + i * 3},${cy - th} q${-6 + i},-20 ${4 + i * 2},-${28 + i * 4}`} stroke={accent} strokeWidth={3} fill="none" strokeLinecap="round" />
            ))}
            <path d={`M44,${cy + th - 2} q8,24 2,46`} stroke={accent} strokeWidth={2} fill="none" />
          </g>
        )}
        {head}
      </g>
    ),
  };
}
