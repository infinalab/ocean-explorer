import type { CombJellyArt, JellyArt, SiphonophoreArt } from '../../data/schema';
import { Glow, RadialGlowDef, outlineOf, shade, wavy, type Ctx, type Rendered } from './util';

/* ============================== JELLYFISH (vertical) ============================== */
export function renderJelly(a: JellyArt, c: Ctx): Rendered {
  const p = a.palette;
  const v = a.variant;
  const id = c.id;
  const stroke = outlineOf(p.body);
  const glow = p.glow ?? '#7ef0ff';
  const accent = p.accent ?? shade(p.body, -0.2);
  const W = 140;
  const H = v === 'man-o-war' ? 200 : v === 'lion' || v === 'nettle' ? 230 : 200;
  const cx = 70;

  if (v === 'man-o-war') {
    return {
      w: W,
      h: H,
      body: (
        <g>
          <defs>
            <linearGradient id={id + 'f'} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={shade(p.body, 0.45)} />
              <stop offset="1" stopColor={p.body} />
            </linearGradient>
          </defs>
          <g className="fx-sway" style={{ transformOrigin: '70px 52px' }}>
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} d={wavy(44 + i * 6, 52, 120 + (i % 3) * 20, 4, 3, i % 2 ? 1 : -1)} stroke={i % 3 ? accent : shade(p.body, 0.1)} strokeWidth={i % 3 ? 1.4 : 2.2} fill="none" opacity={0.85} />
            ))}
          </g>
          <path d="M20,44 C20,26 50,18 90,22 C116,24 124,34 120,44 C110,56 30,58 20,44Z" fill={`url(#${id}f)`} stroke={stroke} strokeWidth={1.4} opacity={0.92} />
          <path d="M34,28 C46,8 70,4 96,14 C88,20 64,24 34,28Z" fill={p.accent ?? '#d96bd8'} stroke={stroke} strokeWidth={1} opacity={0.85} />
          <path d="M36,32 Q70,26 104,32" stroke="#fff" strokeOpacity={0.5} strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
      ),
    };
  }

  const bellW = v === 'moon' ? 58 : v === 'box' ? 34 : v === 'immortal' ? 22 : v === 'big-red' ? 52 : 46;
  const bellH = v === 'helmet' ? 64 : v === 'box' ? 40 : v === 'moon' ? 24 : v === 'atolla' || v === 'crown' ? 26 : 36;
  const top = 18;
  const rim = top + bellH;
  const bell =
    v === 'box'
      ? `M${cx - bellW},${rim} L${cx - bellW + 4},${top + 10} Q${cx},${top - 4} ${cx + bellW - 4},${top + 10} L${cx + bellW},${rim} Q${cx},${rim + 6} ${cx - bellW},${rim}Z`
      : v === 'helmet'
        ? `M${cx - bellW},${rim} C${cx - bellW},${top + 10} ${cx - 16},${top - 6} ${cx},${top - 6} C${cx + 16},${top - 6} ${cx + bellW},${top + 10} ${cx + bellW},${rim} Q${cx},${rim + 8} ${cx - bellW},${rim}Z`
        : `M${cx - bellW},${rim} C${cx - bellW},${top - 2} ${cx + bellW},${top - 2} ${cx + bellW},${rim} ${v === 'atolla' || v === 'crown' ? `Q${cx + bellW * 0.75},${rim + 6} ${cx + bellW * 0.5},${rim} Q${cx + bellW * 0.25},${rim + 6} ${cx},${rim} Q${cx - bellW * 0.25},${rim + 6} ${cx - bellW * 0.5},${rim} Q${cx - bellW * 0.75},${rim + 6} ${cx - bellW},${rim}` : `Q${cx},${rim + 8} ${cx - bellW},${rim}`}Z`;

  const tentacleCount = v === 'lion' ? 22 : v === 'moon' ? 26 : v === 'box' ? 4 : v === 'big-red' ? 0 : v === 'atolla' ? 18 : v === 'helmet' ? 12 : 10;
  const tentLen = v === 'lion' ? 170 : v === 'nettle' ? 150 : v === 'box' ? 140 : v === 'moon' ? 18 : v === 'atolla' ? 40 : 70;
  const tentacles = Array.from({ length: tentacleCount }, (_, i) => {
    const x = v === 'box' ? cx + (i - 1.5) * bellW * 0.62 : cx - bellW * 0.92 + (i / Math.max(1, tentacleCount - 1)) * bellW * 1.84;
    return <path key={i} d={wavy(x, rim, tentLen * (0.8 + ((i * 37) % 10) / 40), v === 'moon' ? 1 : 3, v === 'moon' ? 1 : 3, i % 2 ? 1 : -1)} stroke={v === 'lion' ? shade(p.body, -0.05) : accent} strokeWidth={v === 'lion' ? 1 : 1.2} fill="none" opacity={0.8} />;
  });
  const oral =
    v === 'nettle' || v === 'lion' || v === 'flower'
      ? [-10, 0, 10].map((dx, i) => (
          <path key={i} d={`M${cx + dx},${rim} C${cx + dx - 14},${rim + 50} ${cx + dx + 16},${rim + 80} ${cx + dx - 4},${rim + 140}`} stroke={shade(p.body, 0.3)} strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.75} />
        ))
      : v === 'big-red'
        ? [-24, -8, 8, 24].map((dx, i) => <path key={i} d={`M${cx + dx},${rim} q${dx * 0.4},40 ${dx * 0.6},${70 + (i % 2) * 14}`} stroke={shade(p.body, -0.1)} strokeWidth={12} strokeLinecap="round" fill="none" />)
        : v === 'moon'
          ? [-8, 8].map((dx, i) => <path key={i} d={`M${cx + dx},${rim} q${dx},16 ${dx * 0.6},34`} stroke={shade(p.body, 0.2)} strokeWidth={4} fill="none" opacity={0.7} strokeLinecap="round" />)
          : null;

  const deco = (() => {
    switch (v) {
      case 'moon':
        return [-18, -6, 6, 18].map((dx, i) => <circle key={i} cx={cx + dx} cy={rim - 9} r={6} fill="none" stroke={p.accent ?? '#c9a6e8'} strokeWidth={3} opacity={0.85} />);
      case 'atolla':
      case 'crown':
        return (
          <g>
            <ellipse cx={cx} cy={top + bellH * 0.55} rx={bellW * 0.45} ry={bellH * 0.25} fill={shade(p.body, -0.25)} />
            {Array.from({ length: 12 }, (_, i) => (
              <Glow key={i} x={cx - bellW * 0.85 + i * ((bellW * 1.7) / 11)} y={rim - 2} r={6} gid={id + 'g'} className="ph ring" />
            ))}
          </g>
        );
      case 'helmet':
        return <ellipse cx={cx} cy={top + bellH * 0.55} rx={bellW * 0.5} ry={bellH * 0.3} fill={shade(p.body, -0.3)} />;
      case 'immortal':
        return <ellipse cx={cx} cy={rim - bellH * 0.4} rx={bellW * 0.35} ry={bellH * 0.3} fill={p.accent ?? '#e23a3a'} />;
      default:
        return null;
    }
  })();

  return {
    w: W,
    h: H,
    body: (
      <g className="jelly">
        <defs>
          <radialGradient id={id + 'b'} cx="0.5" cy="0.25" r="0.8">
            <stop offset="0" stopColor={shade(p.body, 0.55)} stopOpacity={0.95} />
            <stop offset="1" stopColor={p.body} stopOpacity={a.translucent ? 0.55 : 0.9} />
          </radialGradient>
          <RadialGlowDef id={id + 'g'} color={glow} />
        </defs>
        <g className="jelly-tentacles fx-sway" style={{ transformOrigin: `${cx}px ${rim}px` }}>
          {tentacles}
          {oral}
        </g>
        <g className="jelly-bell" style={{ transformOrigin: `${cx}px ${rim}px` }}>
          <path d={bell} fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.3} strokeOpacity={0.7} />
          {deco}
          <path d={`M${cx - bellW * 0.6},${top + bellH * 0.35} Q${cx},${top + 2} ${cx + bellW * 0.6},${top + bellH * 0.35}`} stroke="#fff" strokeOpacity={0.45} strokeWidth={3} fill="none" strokeLinecap="round" />
          {a.glow && v !== 'atolla' && v !== 'crown' && <Glow x={cx} y={top + bellH * 0.5} r={bellW * 0.8} gid={id + 'g'} className="ph soft" />}
        </g>
      </g>
    ),
  };
}

/* ============================== COMB JELLY (ctenophore) ============================== */
export function renderComb(a: CombJellyArt, c: Ctx): Rendered {
  const p = a.palette;
  const v = a.variant;
  const id = c.id;
  if (v === 'belt') {
    return {
      w: 260,
      h: 70,
      body: (
        <g>
          <defs>
            <linearGradient id={id + 'r'} x1="0" y1="0" x2="1" y2="0" className="rainbow-grad">
              <stop offset="0" stopColor="#ff5ea8" />
              <stop offset="0.25" stopColor="#ffd84d" />
              <stop offset="0.5" stopColor="#5cff9d" />
              <stop offset="0.75" stopColor="#4dc3ff" />
              <stop offset="1" stopColor="#b77dff" />
            </linearGradient>
          </defs>
          <path className="fx-undulate" d="M10,35 C60,10 100,60 130,35 C160,10 200,60 250,35 L250,42 C200,67 160,17 130,42 C100,67 60,17 10,42Z" fill={p.body} fillOpacity={0.35} stroke={`url(#${id}r)`} strokeWidth={2.4} />
        </g>
      ),
    };
  }
  const W = 120;
  const H = 160;
  const cx = 60;
  const rows = [-26, -15, -5, 5, 15, 26];
  return {
    w: W,
    h: H,
    body: (
      <g>
        <defs>
          <radialGradient id={id + 'b'} cx="0.5" cy="0.35" r="0.7">
            <stop offset="0" stopColor={shade(p.body, 0.5)} stopOpacity={0.55} />
            <stop offset="1" stopColor={p.body} stopOpacity={0.25} />
          </radialGradient>
          <linearGradient id={id + 'r'} x1="0" y1="0" x2="0" y2="1" className="rainbow-grad">
            <stop offset="0" stopColor="#ff5ea8" />
            <stop offset="0.25" stopColor="#ffd84d" />
            <stop offset="0.5" stopColor="#5cff9d" />
            <stop offset="0.75" stopColor="#4dc3ff" />
            <stop offset="1" stopColor="#b77dff" />
          </linearGradient>
        </defs>
        {v === 'lobed' && (
          <path className="fx-sway" style={{ transformOrigin: '60px 100px' }} d="M30,96 C10,120 20,150 50,146 L60,110 L70,146 C100,150 110,120 90,96Z" fill={p.body} fillOpacity={0.25} stroke={shade(p.body, 0.3)} strokeOpacity={0.6} />
        )}
        <path d="M60,14 C92,14 100,60 96,90 C92,112 78,122 60,122 C42,122 28,112 24,90 C20,60 28,14 60,14Z" fill={`url(#${id}b)`} stroke={shade(p.body, 0.4)} strokeOpacity={0.7} strokeWidth={1.2} />
        <g className="comb-rows">
          {rows.map((dx, i) => (
            <path key={i} d={`M${cx + dx * 0.4},20 C${cx + dx * 1.35},40 ${cx + dx * 1.35},90 ${cx + dx * 0.5},118`} stroke={`url(#${id}r)`} strokeWidth={2.6} fill="none" strokeDasharray="3 3" className="comb-row" />
          ))}
        </g>
        <ellipse cx={cx} cy={24} rx={4} ry={3} fill="#fff" opacity={0.7} />
        <path d="M44,36 Q60,26 76,36" stroke="#fff" strokeOpacity={0.4} strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
    ),
  };
}

/* ============================== SIPHONOPHORE ============================== */
export function renderSiphonophore(a: SiphonophoreArt, c: Ctx): Rendered {
  const p = a.palette;
  const id = c.id;
  const glow = p.glow ?? '#7ef0ff';
  const W = 320;
  const H = 120;
  const units = 12;
  return {
    w: W,
    h: H,
    body: (
      <g>
        <defs>
          <RadialGlowDef id={id + 'g'} color={glow} />
        </defs>
        <g className="fx-undulate">
          <path d={`M30,40 C100,30 200,56 310,44`} stroke={shade(p.body, 0.2)} strokeWidth={2} fill="none" />
          {Array.from({ length: units }, (_, i) => {
            const x = 40 + i * 22;
            const y = 40 + Math.sin(i * 0.7) * 6;
            return (
              <g key={i}>
                <path d={wavy(x, y + 4, 40 + (i % 3) * 14, 3, 2)} stroke={p.accent ?? shade(p.body, 0.3)} strokeWidth={1} fill="none" opacity={0.7} />
                <ellipse cx={x} cy={y} rx={6} ry={4} fill={p.body} fillOpacity={0.5} stroke={shade(p.body, 0.3)} strokeWidth={0.8} />
                {a.glow && i % 2 === 0 && <Glow x={x} y={y} r={7} gid={id + 'g'} className="ph" />}
              </g>
            );
          })}
          <ellipse cx={22} cy={40} rx={14} ry={10} fill={p.body} fillOpacity={0.55} stroke={outlineOf(p.body)} strokeWidth={1} />
          <ellipse cx={18} cy={36} rx={4} ry={3} fill="#fff" opacity={0.6} />
        </g>
      </g>
    ),
  };
}
