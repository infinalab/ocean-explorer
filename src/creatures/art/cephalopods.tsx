import type { OctopusArt, SquidArt } from '../../data/schema';
import { BodyGrad, Eye, Glow, RadialGlowDef, mix, outlineOf, rng, shade, type Ctx, type Rendered } from './util';

/* ============================== SQUID ============================== */
export function renderSquid(a: SquidArt, c: Ctx): Rendered {
  const p = a.palette;
  const v = a.variant;
  const id = c.id;
  const stroke = outlineOf(p.body);
  const r = rng(id);
  const glow = p.glow ?? '#6fd3ff';

  if (v === 'bigfin') {
    // Magnapinna: small body, huge fins, very long "elbowed" arm filaments.
    return {
      w: 120,
      h: 240,
      body: (
        <g>
          <defs>
            <BodyGrad id={id + 'b'} top={p.body} bottom={shade(p.body, -0.2)} angle={0} />
          </defs>
          <ellipse cx="60" cy="26" rx="34" ry="14" fill={shade(p.body, 0.1)} stroke={stroke} strokeWidth={1.2} opacity={0.85} />
          <path d="M50,20 C50,8 70,8 70,20 L68,52 L52,52Z" fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.3} />
          <g className="fx-sway" style={{ transformOrigin: '60px 54px' }}>
            {Array.from({ length: 8 }, (_, i) => {
              const sx = 50 + i * 3;
              const ex = 10 + i * 14;
              return <path key={i} d={`M${sx},54 L${sx + (ex - sx) * 0.4},70 Q${ex},90 ${ex + (i % 2 ? 4 : -4)},236`} stroke={shade(p.body, 0.15)} strokeWidth={1.4} fill="none" opacity={0.85} />;
            })}
          </g>
          <Eye x={60} y={44} r={3} />
        </g>
      ),
    };
  }

  if (v === 'glass') {
    return {
      w: 110,
      h: 200,
      body: (
        <g opacity={0.9}>
          <defs>
            <RadialGlowDef id={id + 'g'} color={glow} />
          </defs>
          <path d="M55,8 C80,10 82,60 76,110 C72,130 64,140 55,142 C46,140 38,130 34,110 C28,60 30,10 55,8Z" fill={p.body} fillOpacity={0.25} stroke={shade(p.body, -0.1)} strokeWidth={1.2} />
          <path d="M46,10 q-12,-2 -14,8 q8,-2 14,0z M64,10 q12,-2 14,8 q-8,-2 -14,0z" fill={p.body} fillOpacity={0.35} stroke={shade(p.body, -0.1)} />
          <ellipse cx="55" cy="90" rx="9" ry="16" fill={p.accent ?? '#f1a24a'} opacity={0.75} />
          <g className="fx-sway" style={{ transformOrigin: '55px 142px' }}>
            {[-12, -6, 0, 6, 12].map((dx, i) => (
              <path key={i} d={`M${55 + dx * 0.4},142 q${dx},20 ${dx * 1.3},${44 + (i % 2) * 6}`} stroke={shade(p.body, 0.1)} strokeWidth={2} fill="none" opacity={0.7} />
            ))}
          </g>
          <Eye x={46} y={138} r={5} />
          <Eye x={64} y={138} r={5} />
          <Glow x={46} y={146} r={6} gid={id + 'g'} className="ph" />
          <Glow x={64} y={146} r={6} gid={id + 'g'} className="ph" />
        </g>
      ),
    };
  }

  if (v === 'cuttlefish') {
    return {
      w: 200,
      h: 110,
      body: (
        <g>
          <defs>
            <BodyGrad id={id + 'b'} top={p.body} bottom={p.belly ?? shade(p.body, 0.4)} />
          </defs>
          <path className="fx-skirt" d="M60,34 C80,24 140,24 168,40 C172,50 172,62 168,70 C140,86 80,86 60,76" fill="none" stroke={shade(p.body, 0.35)} strokeWidth={6} strokeLinecap="round" opacity={0.8} />
          <ellipse cx="114" cy="55" rx="56" ry="24" fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.5} />
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d={`M${80 + r() * 70},${40 + r() * 16} q4,-3 8,0`} stroke={p.accent ?? '#fff'} strokeWidth={1.4} fill="none" opacity={0.6} />
          ))}
          <path d="M58,50 C44,46 30,46 16,52 M58,56 C44,56 28,58 14,62 M58,62 C46,66 34,70 22,74" stroke={p.fin ?? shade(p.body, -0.05)} strokeWidth={5} strokeLinecap="round" fill="none" className="fx-arms" />
          <ellipse cx="64" cy="48" rx="7" ry="5" fill="#f6eecb" stroke={stroke} strokeWidth={0.8} />
          <path d="M59,48 q2.5,3 5,0 q2.5,3 5,0" stroke="#111" strokeWidth={1.6} fill="none" />
        </g>
      ),
    };
  }

  const big = v === 'giant' || v === 'colossal';
  const W = big ? 300 : 230;
  const H = 110;
  const cy = 52;
  const mantleLen = v === 'colossal' ? 110 : big ? 100 : v === 'firefly' ? 70 : 90;
  const mw = v === 'colossal' ? 26 : v === 'firefly' ? 13 : 18;
  const x0 = 14;
  const x1 = x0 + mantleLen;
  const mantle = `M${x0},${cy} C${x0 + 10},${cy - mw * 0.8} ${x0 + 40},${cy - mw} ${x1},${cy - mw * 0.95} L${x1},${cy + mw * 0.95} C${x0 + 40},${cy + mw} ${x0 + 10},${cy + mw * 0.8} ${x0},${cy}Z`;
  const finD =
    v === 'firefly' || v === 'humboldt' || v === 'common'
      ? `M${x0 + 4},${cy} L${x0 + 30},${cy - mw - 12} L${x0 + 44},${cy - mw * 0.8} L${x0 + 44},${cy + mw * 0.8} L${x0 + 30},${cy + mw + 12}Z`
      : `M${x0 + 4},${cy} C${x0 + 10},${cy - mw - 16} ${x0 + 30},${cy - mw - 14} ${x0 + 40},${cy - mw * 0.7} L${x0 + 40},${cy + mw * 0.7} C${x0 + 30},${cy + mw + 14} ${x0 + 10},${cy + mw + 16} ${x0 + 4},${cy}Z`;
  const headX = x1 + 16;
  const armLen = big ? 120 : 70;
  const arms = Array.from({ length: 8 }, (_, i) => {
    const spread = (i - 3.5) * (big ? 4.2 : 3.2);
    return `M${headX + 4},${cy + spread * 0.25} C${headX + armLen * 0.4},${cy + spread * 0.8} ${headX + armLen * 0.7},${cy + spread * 1.3 + (i % 2 ? 4 : -4)} ${headX + armLen * (0.85 + (i % 3) * 0.05)},${cy + spread * 1.6}`;
  });
  const tentacles = [-1, 1].map((s) => `M${headX + 6},${cy + s * 3} C${headX + armLen * 0.7},${cy + s * 10} ${W - 40},${cy + s * 26} ${W - 10},${cy + s * 20}`);
  const eyeR = v === 'colossal' ? 11 : v === 'giant' ? 10 : v === 'cockeyed' ? 9 : 6;
  const fill = `url(#${id}b)`;
  return {
    w: W,
    h: H,
    body: (
      <g opacity={a.translucent ? 0.75 : 1}>
        <defs>
          <BodyGrad id={id + 'b'} top={p.body} bottom={p.belly ?? shade(p.body, 0.25)} />
          <RadialGlowDef id={id + 'g'} color={glow} />
        </defs>
        <g className="fx-arms" style={{ transformOrigin: `${headX}px ${cy}px` }}>
          {tentacles.map((d, i) => (
            <g key={'t' + i}>
              <path d={d} stroke={p.fin ?? shade(p.body, -0.05)} strokeWidth={big ? 3 : 2} fill="none" strokeLinecap="round" />
              <ellipse cx={W - 12} cy={cy + (i ? 20 : -20)} rx={big ? 10 : 6} ry={big ? 4 : 3} fill={p.fin ?? p.body} stroke={stroke} strokeWidth={0.8} />
            </g>
          ))}
          {arms.map((d, i) => (
            <path key={i} d={d} stroke={shade(p.fin ?? p.body, i % 2 ? 0.05 : -0.05)} strokeWidth={big ? 5 : 4} fill="none" strokeLinecap="round" />
          ))}
        </g>
        <path className="fx-fin" style={{ transformOrigin: `${x0 + 24}px ${cy}px` }} d={finD} fill={shade(p.body, 0.08)} stroke={stroke} strokeWidth={1.2} />
        <path d={mantle} fill={fill} stroke={stroke} strokeWidth={1.5} />
        <ellipse cx={headX - 4} cy={cy} rx={18} ry={mw * 0.82} fill={fill} stroke={stroke} strokeWidth={1.4} />
        {Array.from({ length: v === 'firefly' ? 26 : 14 }, (_, i) => (
          <circle key={i} cx={x0 + 20 + r() * (mantleLen + 10)} cy={cy - mw * 0.7 + r() * mw * 1.4} r={v === 'firefly' ? 1.6 : 1.2 + r() * 1.6} fill={v === 'firefly' ? '#8fe8ff' : shade(p.body, -0.25)} opacity={v === 'firefly' ? 1 : 0.55} className={v === 'firefly' ? 'ph' : undefined} />
        ))}
        {(v === 'firefly' || a.glow) && Array.from({ length: 6 }, (_, i) => <Glow key={'g' + i} x={headX + armLen * 0.85} y={cy + (i - 2.5) * 6} r={5} gid={id + 'g'} className="ph" />)}
        <path d={`M${x0 + 16},${cy - mw * 0.55} Q${x0 + 50},${cy - mw * 0.9} ${x1 - 4},${cy - mw * 0.7}`} stroke="#fff" strokeOpacity={0.25} strokeWidth={3} fill="none" strokeLinecap="round" />
        <Eye x={headX - 4} y={cy - 2} r={eyeR} iris={big ? '#101820' : undefined} />
        {v === 'cockeyed' && <Eye x={headX - 4} y={cy + 9} r={3.5} />}
        {c.st.ink && (
          <g className="ink-cloud">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle key={i} cx={x1 + 10 + i * 14} cy={cy + (i % 2 ? 10 : -8)} r={14 + i * 3} fill={a.palette.glow && v !== 'humboldt' ? '#4fe3ff' : '#1a1320'} opacity={0.55} />
            ))}
          </g>
        )}
      </g>
    ),
  };
}

/* ============================== OCTOPUS ============================== */
export function renderOctopus(a: OctopusArt, c: Ctx): Rendered {
  const p = a.palette;
  const v = a.variant;
  const id = c.id;
  const phase = c.st.colorPhase ?? 0;
  // Color change: blend body toward a camouflage / signal color.
  const shifted = phase > 0 ? mix(p.body, p.accent ?? '#c8b48a', phase) : p.body;
  const stroke = outlineOf(p.body);
  const r = rng(id);
  const glow = p.glow ?? '#7fd8ff';

  if (v === 'dumbo') {
    return {
      w: 170,
      h: 160,
      body: (
        <g>
          <defs>
            <BodyGrad id={id + 'b'} top={shade(shifted, 0.1)} bottom={shade(shifted, -0.12)} />
          </defs>
          <g className="dumbo-ears">
            <path className="ear-l" style={{ transformOrigin: '60px 52px' }} d="M60,52 C40,30 22,34 18,48 C24,58 44,62 60,60Z" fill={shade(shifted, -0.08)} stroke={stroke} strokeWidth={1.3} />
            <path className="ear-r" style={{ transformOrigin: '110px 52px' }} d="M110,52 C130,30 148,34 152,48 C146,58 126,62 110,60Z" fill={shade(shifted, -0.08)} stroke={stroke} strokeWidth={1.3} />
          </g>
          <path className="dumbo-web" d="M40,96 C46,120 58,140 70,146 C78,138 80,130 85,130 C90,130 92,138 100,146 C112,140 124,120 130,96Z" fill={shade(shifted, -0.05)} stroke={stroke} strokeWidth={1.3} opacity={0.9} />
          {[52, 68, 85, 102, 118].map((x, i) => (
            <path key={i} d={`M${x},100 Q${x + (i - 2) * 3},${125} ${x + (i - 2) * 6},${144}`} stroke={shade(shifted, -0.25)} strokeWidth={1} fill="none" />
          ))}
          <path d="M85,22 C116,22 132,54 128,82 C126,100 108,108 85,108 C62,108 44,100 42,82 C38,54 54,22 85,22Z" fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.6} />
          <path d="M66,36 Q84,26 104,36" stroke="#fff" strokeOpacity={0.3} strokeWidth={4} fill="none" strokeLinecap="round" />
          <Eye x={68} y={78} r={7} />
          <Eye x={102} y={78} r={7} />
        </g>
      ),
    };
  }

  if (v === 'vampire') {
    const cloakOpen = !!c.st.flash;
    return {
      w: 170,
      h: 170,
      body: (
        <g>
          <defs>
            <BodyGrad id={id + 'b'} top={shade(p.body, 0.08)} bottom={shade(p.body, -0.2)} />
            <RadialGlowDef id={id + 'g'} color={glow} />
          </defs>
          <path d="M60,40 C44,26 36,30 34,40 C42,46 52,48 60,48Z M110,40 C126,26 134,30 136,40 C128,46 118,48 110,48Z" fill={shade(p.body, -0.1)} stroke={stroke} strokeWidth={1.2} className="fx-fin" style={{ transformOrigin: '85px 44px' }} />
          <path className="vamp-cloak" d={cloakOpen ? 'M30,96 C24,130 40,160 85,164 C130,160 146,130 140,96 C120,110 50,110 30,96Z' : 'M44,94 C40,120 56,150 85,152 C114,150 130,120 126,94 C110,104 60,104 44,94Z'} fill={shade(p.body, -0.18)} stroke={stroke} strokeWidth={1.3} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const x = (cloakOpen ? 36 : 50) + i * (cloakOpen ? 16 : 12);
            return (
              <g key={i}>
                <path d={`M${x},104 q${(i - 3) * 2},20 ${(i - 3) * 4},${cloakOpen ? 52 : 42}`} stroke={shade(p.body, -0.35)} strokeWidth={1} fill="none" />
                {[0, 1, 2].map((k) => (
                  <path key={k} d={`M${x + (i - 3) * (k + 1) * 1.1},${116 + k * 12} l-2,4 m4,-4 l2,4`} stroke="#e8d9c9" strokeWidth={0.8} opacity={0.6} />
                ))}
              </g>
            );
          })}
          <path d="M85,18 C112,18 124,50 122,80 C120,98 104,104 85,104 C66,104 50,98 48,80 C46,50 58,18 85,18Z" fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.5} />
          <Glow x={60} y={36} r={8} gid={id + 'g'} className="ph" />
          <Glow x={110} y={36} r={8} gid={id + 'g'} className="ph" />
          {c.st.flash && Array.from({ length: 10 }, (_, i) => <Glow key={i} x={40 + r() * 90} y={120 + r() * 40} r={5 + r() * 5} gid={id + 'g'} className="mucus" />)}
          <Eye x={70} y={78} r={8} ring="#9fd7ff" iris="#13213a" />
          <Eye x={100} y={78} r={8} ring="#9fd7ff" iris="#13213a" />
        </g>
      ),
    };
  }

  // Generic octopus (head on top, curling arms)
  const W = 180;
  const H = 170;
  const fill = `url(#${id}b)`;
  const arms = Array.from({ length: 8 }, (_, i) => {
    const sx = 56 + i * 9.5;
    const dir = i < 4 ? -1 : 1;
    const ex = sx + dir * (20 + (i % 4) * 10);
    const ey = 150 + (i % 2) * 10;
    return `M${sx},96 C${sx + dir * 4},120 ${ex - dir * 18},${ey - 10} ${ex},${ey} q${dir * 10},2 ${dir * 6},-10`;
  });
  return {
    w: W,
    h: H,
    body: (
      <g opacity={a.translucent ? 0.6 : 1}>
        <defs>
          <BodyGrad id={id + 'b'} top={shade(shifted, 0.12)} bottom={shade(shifted, -0.15)} />
        </defs>
        <g className="fx-arms-octo" style={{ transformOrigin: '90px 96px' }}>
          {arms.map((d, i) => (
            <path key={i} d={d} stroke={shade(shifted, i % 2 ? -0.05 : -0.15)} strokeWidth={v === 'giant-pacific' ? 10 : 8} fill="none" strokeLinecap="round" />
          ))}
          {arms.map((d, i) => (
            <path key={'s' + i} d={d} stroke={shade(shifted, 0.5)} strokeWidth={2} strokeDasharray="1 5" fill="none" strokeLinecap="round" opacity={0.7} />
          ))}
        </g>
        <path d="M90,14 C126,14 140,50 134,76 C130,94 114,104 90,104 C66,104 50,94 46,76 C40,50 54,14 90,14Z" fill={fill} stroke={stroke} strokeWidth={1.6} />
        {Array.from({ length: 12 }, (_, i) => (
          <circle key={i} cx={60 + r() * 60} cy={28 + r() * 50} r={2 + r() * 3} fill={shade(shifted, -0.25)} opacity={0.4} />
        ))}
        {v === 'blue-ringed' &&
          Array.from({ length: 16 }, (_, i) => (
            <circle key={'ring' + i} cx={56 + r() * 68} cy={26 + r() * 70} r={3.2} fill="none" stroke="#1f6bff" strokeWidth={2} className="blue-ring" />
          ))}
        {v === 'mimic' && [0, 1, 2, 3].map((i) => <path key={i} d={`M${54 + i * 2},${36 + i * 16} Q90,${30 + i * 16} ${126 - i * 2},${36 + i * 16}`} stroke="#3b2316" strokeWidth={5} fill="none" opacity={0.6} />)}
        <path d="M70,30 Q90,20 110,30" stroke="#fff" strokeOpacity={0.3} strokeWidth={4} fill="none" strokeLinecap="round" />
        <Eye x={74} y={78} r={6} iris="#2a1d10" />
        <Eye x={106} y={78} r={6} iris="#2a1d10" />
        <path d="M84,92 q6,5 12,0" stroke={stroke} strokeWidth={1.4} fill="none" />
        {c.st.ink && (
          <g className="ink-cloud">
            {[0, 1, 2, 3, 4].map((i) => (
              <circle key={i} cx={60 + i * 16} cy={140 + (i % 2) * 10} r={18 + i * 2} fill="#1a1320" opacity={0.5} />
            ))}
          </g>
        )}
      </g>
    ),
  };
}
