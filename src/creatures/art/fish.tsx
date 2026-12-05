import type { FishArt } from '../../data/schema';
import { BodyGrad, Eye, Glow, RadialGlowDef, outlineOf, rng, shade, type Ctx, type Rendered } from './util';

const o = (x: number) => x.toFixed(1);

function bodyPath(x0: number, x1: number, cy: number, bh: number, headBlunt = 0.55): string {
  const t = bh / 2;
  return [
    `M${x0},${o(cy)}`,
    `C${x0 + 6},${o(cy - t * 1.1 * headBlunt * 1.8)} ${x0 + 55},${o(cy - t * 1.08)} ${x0 + 95},${o(cy - t * 0.92)}`,
    `C${x1 - 22},${o(cy - t * 0.62)} ${x1 - 8},${o(cy - t * 0.32)} ${x1},${o(cy - t * 0.2)}`,
    `L${x1},${o(cy + t * 0.2)}`,
    `C${x1 - 8},${o(cy + t * 0.32)} ${x1 - 22},${o(cy + t * 0.62)} ${x0 + 95},${o(cy + t * 0.9)}`,
    `C${x0 + 55},${o(cy + t * 1.05)} ${x0 + 6},${o(cy + t * 1.1 * headBlunt * 1.6)} ${x0},${o(cy)}Z`,
  ].join(' ');
}

function tailPath(kind: FishArt['tail'], x: number, cy: number, T: number): string | null {
  switch (kind) {
    case 'fork':
      return `M${x - 2},${cy} C${x + 10},${cy - T * 0.4} ${x + 22},${cy - T * 0.9} ${x + 34},${cy - T} L${x + 22},${cy} L${x + 34},${cy + T} C${x + 22},${cy + T * 0.9} ${x + 10},${cy + T * 0.4} ${x - 2},${cy}Z`;
    case 'lunate':
      return `M${x - 2},${cy} C${x + 8},${cy - T * 0.3} ${x + 22},${cy - T * 0.9} ${x + 34},${cy - T * 1.15} C${x + 26},${cy - T * 0.4} ${x + 26},${cy + T * 0.4} ${x + 34},${cy + T * 1.15} C${x + 22},${cy + T * 0.9} ${x + 8},${cy + T * 0.3} ${x - 2},${cy}Z`;
    case 'round':
      return `M${x - 2},${cy - T * 0.25} C${x + 18},${cy - T * 1.1} ${x + 36},${cy - T * 0.7} ${x + 36},${cy} C${x + 36},${cy + T * 0.7} ${x + 18},${cy + T * 1.1} ${x - 2},${cy + T * 0.25}Z`;
    case 'square':
      return `M${x - 2},${cy - T * 0.25} L${x + 26},${cy - T * 0.9} C${x + 30},${cy - T * 0.3} ${x + 30},${cy + T * 0.3} ${x + 26},${cy + T * 0.9} L${x - 2},${cy + T * 0.25}Z`;
    case 'tapered':
      return `M${x - 2},${cy - T * 0.3} C${x + 20},${cy - T * 0.2} ${x + 34},${cy - 2} ${x + 44},${cy} C${x + 34},${cy + 2} ${x + 20},${cy + T * 0.2} ${x - 2},${cy + T * 0.3}Z`;
    default:
      return null;
  }
}

function dorsalPath(kind: FishArt['dorsal'], x0: number, cy: number, bh: number): string | null {
  const top = cy - bh / 2;
  switch (kind) {
    case 'normal':
      return `M${x0 + 62},${top + 3} C${x0 + 72},${top - bh * 0.35} ${x0 + 88},${top - bh * 0.42} ${x0 + 100},${top - bh * 0.4} C${x0 + 98},${top - bh * 0.2} ${x0 + 104},${top} ${x0 + 112},${top + bh * 0.12}Z`;
    case 'tall':
      return `M${x0 + 58},${top + 4} C${x0 + 66},${top - bh * 0.7} ${x0 + 84},${top - bh * 0.85} ${x0 + 96},${top - bh * 0.8} C${x0 + 96},${top - bh * 0.4} ${x0 + 104},${top} ${x0 + 114},${top + bh * 0.15}Z`;
    case 'spiny': {
      let d = `M${x0 + 40},${top + 6}`;
      for (let i = 0; i < 7; i++) {
        const x = x0 + 44 + i * 11;
        d += ` L${x},${top - bh * 0.32 - (i % 2) * 2} L${x + 5},${top - bh * 0.12 + 2}`;
      }
      d += ` C${x0 + 125},${top - bh * 0.3} ${x0 + 135},${top - bh * 0.1} ${x0 + 138},${top + bh * 0.2}Z`;
      return d;
    }
    case 'long':
      return `M${x0 + 30},${top + 6} C${x0 + 50},${top - bh * 0.25} ${x0 + 120},${top - bh * 0.2} ${x0 + 142},${top + bh * 0.28}Z`;
    case 'sail':
      return `M${x0 + 30},${top + 6} C${x0 + 40},${top - bh * 1.6} ${x0 + 110},${top - bh * 1.5} ${x0 + 120},${top + bh * 0.1}Z`;
    default:
      return null;
  }
}

export function renderFish(a: FishArt, c: Ctx): Rendered {
  const p = a.palette;
  const v = a.variant;
  const elong = v === 'sunfish' ? 1.3 : v === 'puffer' ? 1.5 : v === 'butterfly' || v === 'tang' ? 1.7 : a.elongation;
  const bh = Math.max(16, Math.min(110, 150 / elong));
  const W = v === 'swordfish' ? 260 : 230;
  const sx = v === 'swordfish' ? 50 : 20; // snout x
  const tallFins = a.dorsal === 'sail' ? bh * 1.6 : a.dorsal === 'tall' ? bh * 0.9 : bh * 0.5;
  const H = Math.round(bh + tallFins + (v === 'tripod' ? 70 : 30) + (v === 'sunfish' ? bh * 0.9 : 0));
  const cy = Math.round(tallFins + bh / 2 + 12 + (v === 'sunfish' ? bh * 0.35 : 0));
  const x1 = sx + 145;
  const id = c.id;
  const stroke = outlineOf(p.body);
  const belly = p.belly ?? shade(p.body, 0.45);
  const fin = p.fin ?? shade(p.body, -0.1);
  const accent = p.accent ?? shade(p.body, -0.4);
  const glow = p.glow ?? '#7df9ff';
  const r = rng(id + v);
  const sw = 1.6;
  const translucent = a.translucent ? 0.62 : 1;

  /* ----- special silhouettes ----- */
  if (v === 'puffer') {
    const inflate = c.st.inflated ? 1.45 : 1;
    const R = 34 * inflate;
    const cx = 100;
    const cyp = 70;
    const spines: string[] = [];
    if (c.st.inflated)
      for (let i = 0; i < 28; i++) {
        const ang = (i / 28) * Math.PI * 2;
        const x = cx + Math.cos(ang) * R;
        const y = cyp + Math.sin(ang) * R * 0.92;
        spines.push(`M${o(x)},${o(y)} L${o(cx + Math.cos(ang) * (R + 9))},${o(cyp + Math.sin(ang) * (R * 0.92 + 9))}`);
      }
    return {
      w: 200,
      h: 140,
      body: (
        <g>
          <defs>
            <BodyGrad id={id + 'b'} top={p.body} bottom={belly} />
          </defs>
          <g className="fx-tail" style={{ transformOrigin: `${cx + R - 4}px ${cyp}px` }}>
            <path d={`M${cx + R - 6},${cyp} L${cx + R + 26},${cyp - 16} Q${cx + R + 20},${cyp} ${cx + R + 26},${cyp + 16}Z`} fill={fin} stroke={stroke} strokeWidth={sw} />
          </g>
          <path d={spines.join(' ')} stroke={stroke} strokeWidth={2} strokeLinecap="round" />
          <ellipse className="puffer-body" cx={cx} cy={cyp} rx={R * 1.12} ry={R * (c.st.inflated ? 0.98 : 0.78)} fill={`url(#${id}b)`} stroke={stroke} strokeWidth={sw} />
          {Array.from({ length: 14 }, (_, i) => (
            <circle key={i} cx={cx - R * 0.6 + r() * R * 1.4} cy={cyp - R * 0.55 + r() * R * 0.6} r={2.2} fill={accent} opacity={0.75} />
          ))}
          <path d={`M${cx - 6},${cyp - R * 0.5} q8,-10 16,-2 l-4,8z`} fill={fin} stroke={stroke} strokeWidth={1} />
          <path className="fx-fin" style={{ transformOrigin: `${cx - 4}px ${cyp + 6}px` }} d={`M${cx - 4},${cyp + 4} q-4,14 10,18 q-2,-10 -10,-18z`} fill={fin} stroke={stroke} strokeWidth={1} />
          <Eye x={cx - R * 0.62} y={cyp - R * 0.18} r={7} />
          <ellipse cx={cx - R * 1.08} cy={cyp + 4} rx={4} ry={3} fill={shade(p.body, -0.3)} />
        </g>
      ),
    };
  }

  if (v === 'sunfish') {
    const R = bh * 0.75;
    const cx = 110;
    return {
      w: 230,
      h: H,
      body: (
        <g>
          <defs>
            <BodyGrad id={id + 'b'} top={p.body} bottom={belly} />
          </defs>
          <path className="fx-fin" style={{ transformOrigin: `${cx + 20}px ${cy - R * 0.8}px` }} d={`M${cx + 5},${cy - R * 0.8} C${cx + 15},${cy - R * 1.9} ${cx + 30},${cy - R * 2} ${cx + 45},${cy - R * 1.85} L${cx + 40},${cy - R * 0.55}Z`} fill={fin} stroke={stroke} strokeWidth={sw} />
          <path className="fx-fin fx-fin-b" style={{ transformOrigin: `${cx + 20}px ${cy + R * 0.8}px` }} d={`M${cx + 5},${cy + R * 0.8} C${cx + 15},${cy + R * 1.9} ${cx + 30},${cy + R * 2} ${cx + 45},${cy + R * 1.85} L${cx + 40},${cy + R * 0.55}Z`} fill={fin} stroke={stroke} strokeWidth={sw} />
          <path d={`M${cx - R * 1.1},${cy} C${cx - R * 1.1},${cy - R * 1.05} ${cx + R * 0.4},${cy - R * 1.05} ${cx + R * 0.95},${cy - R * 0.7} C${cx + R * 1.25},${cy - R * 0.3} ${cx + R * 1.25},${cy + R * 0.3} ${cx + R * 0.95},${cy + R * 0.7} C${cx + R * 0.4},${cy + R * 1.05} ${cx - R * 1.1},${cy + R * 1.05} ${cx - R * 1.1},${cy}Z`} fill={`url(#${id}b)`} stroke={stroke} strokeWidth={sw} />
          <path d={`M${cx + R * 0.95},${cy - R * 0.7} q${R * 0.32},${R * 0.2} ${R * 0.28},${R * 0.7} q${R * 0.04},${R * 0.5} -${R * 0.28},${R * 0.7}`} fill={shade(fin, 0.1)} stroke={stroke} strokeWidth={sw} />
          {Array.from({ length: 10 }, (_, i) => (
            <circle key={i} cx={cx - R * 0.5 + r() * R * 1.3} cy={cy - R * 0.6 + r() * R * 1.2} r={2 + r() * 3} fill={shade(p.body, 0.25)} opacity={0.5} />
          ))}
          <path d={`M${cx - R * 0.2},${cy - R * 0.1} q6,-10 10,4 q-2,10 -10,-4z`} fill={fin} stroke={stroke} strokeWidth={1} />
          <Eye x={cx - R * 0.72} y={cy - R * 0.25} r={7} />
          <ellipse cx={cx - R * 1.08} cy={cy + 2} rx={3.5} ry={4} fill={shade(p.body, -0.4)} />
        </g>
      ),
    };
  }

  const isTadpole = v === 'blob' || v === 'snailfish' || v === 'grenadier';
  let body = bodyPath(sx, x1, cy, bh, v === 'hatchet' ? 0.9 : 0.55);
  if (isTadpole) {
    const t = bh / 2;
    const head = v === 'blob' ? 1.25 : 1.05;
    body = `M${sx},${cy + 4} C${sx},${cy - t * 1.2 * head} ${sx + 70},${cy - t * 1.15 * head} ${sx + 88},${cy - t * 0.6} C${sx + 110},${cy - t * 0.3} ${x1 + 20},${cy - 3} ${x1 + 45},${cy} C${x1 + 20},${cy + 3} ${sx + 110},${cy + t * 0.35} ${sx + 85},${cy + t * 0.7} C${sx + 60},${cy + t * 1.1 * head} ${sx},${cy + t * 0.9 * head} ${sx},${cy + 4}Z`;
  }
  if (v === 'hatchet') {
    const t = bh / 2;
    body = `M${sx},${cy - t * 0.3} C${sx + 20},${cy - t * 1.05} ${sx + 60},${cy - t * 1.1} ${sx + 95},${cy - t * 0.85} L${x1},${cy - t * 0.18} L${x1},${cy + t * 0.18} C${sx + 110},${cy + t * 0.6} ${sx + 70},${cy + t * 1.25} ${sx + 40},${cy + t * 1.15} C${sx + 15},${cy + t} ${sx},${cy + t * 0.3} ${sx},${cy - t * 0.3}Z`;
  }

  const T = Math.max(14, bh * 0.55);
  const tail = isTadpole ? null : tailPath(a.tail, x1, cy, T);
  const dorsal = dorsalPath(a.dorsal, sx, cy, bh);
  const eyeR = a.eye === 'big' ? Math.max(7, bh * 0.16) : a.eye === 'small' ? Math.max(2.5, bh * 0.06) : Math.max(4.5, bh * 0.1);
  const eyeX = sx + (v === 'blob' ? 30 : v === 'grenadier' ? 30 : Math.max(16, bh * 0.28));
  const eyeY = cy - bh * (v === 'hatchet' ? 0.2 : 0.14);

  const patterns: JSX.Element[] = [];
  // All body patterns are clipped to the body outline (see <clipPath> below).
  const top = cy - bh / 2 - 2;
  const bot = cy + bh / 2 + 2;
  if (v === 'butterfly') {
    // Butterflyfish: dark bar through the eye, fine diagonal lines, eyespot near the tail.
    patterns.push(<path key="eyebar" d={`M${eyeX - 7},${top} Q${eyeX - 2},${cy} ${eyeX - 6},${bot} L${eyeX + 7},${bot} Q${eyeX + 11},${cy} ${eyeX + 7},${top}Z`} fill="#1d1d1f" opacity={0.92} />);
    for (let i = 0; i < 7; i++) {
      const x = sx + 44 + i * 14;
      patterns.push(<path key={'dl' + i} d={`M${x},${top} L${x + bh * 0.45},${bot}`} stroke={shade(p.body, -0.25)} strokeWidth={1.4} opacity={0.55} />);
    }
  } else if (a.pattern === 'bands' || v === 'clown') {
    // Clownfish: three white bands (head, middle, tail base) with thin black edges.
    const bands = v === 'clown' ? [{ x: eyeX + 10, w: 12 }, { x: sx + 80, w: 14 }, { x: x1 - 12, w: 7 }] : [sx + 40, sx + 70, sx + 100, sx + 130].map((x) => ({ x, w: 9 }));
    bands.forEach(({ x, w }, i) => {
      const bend = v === 'clown' ? (i === 1 ? -6 : 4) : 3;
      patterns.push(
        <path key={'b' + i} d={`M${x},${top} Q${x + bend},${cy} ${x},${bot} L${x + w},${bot} Q${x + w + bend},${cy} ${x + w},${top}Z`} fill={accent} stroke={v === 'clown' ? '#1b1b1b' : 'none'} strokeWidth={v === 'clown' ? 1.8 : 0} />,
      );
    });
  }
  if (a.pattern === 'stripes' || v === 'lionfish') {
    for (let i = 0; i < (v === 'lionfish' ? 11 : 4); i++) {
      if (v === 'lionfish') {
        // Lionfish: alternating thin and wide pale stripes, slightly curved.
        const x = sx + 14 + i * 12;
        patterns.push(<path key={'s' + i} d={`M${x},${top} Q${x + 5},${cy} ${x - 1},${bot}`} stroke={accent} strokeWidth={i % 2 ? 2 : 4.5} fill="none" opacity={0.9} />);
      } else {
        const y = cy - bh * 0.3 + i * bh * 0.18;
        patterns.push(<path key={'s' + i} d={`M${sx + 18},${y} Q${sx + 80},${y - 4} ${x1},${cy + (y - cy) * 0.3}`} stroke={accent} strokeWidth={2.2} fill="none" opacity={0.7} />);
      }
    }
  }
  if (a.pattern === 'spots' || v === 'coelacanth') {
    for (let i = 0; i < 16; i++)
      patterns.push(<circle key={'p' + i} cx={sx + 30 + r() * 120} cy={cy - bh * 0.35 + r() * bh * 0.7} r={1.6 + r() * 2.4} fill={accent} opacity={0.8} />);
  }
  if (v === 'tuna') {
    for (let i = 0; i < 6; i++) {
      patterns.push(<path key={'f' + i} d={`M${x1 - 34 + i * 6},${cy - bh * 0.32 + i * 0.9} l3,-5 l3,5z`} fill={accent} />);
      patterns.push(<path key={'g' + i} d={`M${x1 - 34 + i * 6},${cy + bh * 0.32 - i * 0.9} l3,5 l3,-5z`} fill={accent} />);
    }
  }
  if (v === 'butterfly') patterns.push(<circle key="eyespot" cx={x1 - 30} cy={cy - bh * 0.1} r={bh * 0.09} fill="#1a1a1a" stroke="#fff" strokeWidth={1.5} />);

  const photophores =
    a.photophores &&
    Array.from({ length: 9 }, (_, i) => {
      const x = sx + 30 + i * 13;
      const y = cy + bh * (0.36 - Math.abs(i - 3) * 0.02);
      return <Glow key={'ph' + i} x={x} y={y} r={4.5} gid={id + 'g'} className="ph" />;
    });

  const mouth = (() => {
    switch (a.mouth) {
      case 'fangs':
        return (
          <g>
            <path d={`M${sx - 2},${cy - 2} L${sx + 34},${cy + 6} L${sx},${cy + 14}Z`} fill="#1a0b10" stroke={stroke} strokeWidth={1} />
            {[4, 12, 20, 28].map((d, i) => (
              <path key={i} d={`M${sx + d},${cy + (i % 2 ? 8 : 0)} l2,${i % 2 ? -12 : 14} l2,${i % 2 ? 12 : -14}z`} fill="#eef3f6" />
            ))}
          </g>
        );
      case 'big':
        return <path d={`M${sx - 1},${cy + 1} Q${sx + 18},${cy + 12} ${sx + 30},${cy + 6}`} stroke={stroke} strokeWidth={2} fill="none" strokeLinecap="round" />;
      case 'beak':
        return <path d={`M${sx - 4},${cy - 2} q6,-6 12,-2 q-2,6 -12,8z`} fill={shade(p.accent ?? p.body, 0.4)} stroke={stroke} strokeWidth={1.2} />;
      case 'down':
        return <path d={`M${sx + 2},${cy + 8} q6,6 12,0`} stroke={stroke} strokeWidth={2} fill="none" strokeLinecap="round" />;
      case 'small':
        return <path d={`M${sx},${cy + 2} q4,3 8,1`} stroke={stroke} strokeWidth={1.5} fill="none" strokeLinecap="round" />;
      default:
        return <path d={`M${sx},${cy + 2} q6,5 12,2`} stroke={stroke} strokeWidth={1.6} fill="none" strokeLinecap="round" />;
    }
  })();

  const finEls: JSX.Element[] = [];
  // pectoral
  if (v === 'flying')
    finEls.push(<path key="wing" className="fx-fin" style={{ transformOrigin: `${sx + 50}px ${cy}px` }} d={`M${sx + 46},${cy} C${sx + 70},${cy - bh * 2.2} ${sx + 150},${cy - bh * 2.3} ${sx + 170},${cy - bh * 1.8} C${sx + 120},${cy - bh * 1.2} ${sx + 80},${cy - bh * 0.4} ${sx + 60},${cy + 2}Z`} fill={shade(fin, 0.2)} stroke={stroke} strokeWidth={1.2} opacity={0.85} />);
  else if (v === 'lionfish')
    for (let i = 0; i < 6; i++)
      finEls.push(<path key={'lf' + i} className="fx-fin" style={{ transformOrigin: `${sx + 44}px ${cy + 6}px` }} d={`M${sx + 44},${cy + 6} Q${sx + 60 + i * 6},${cy + bh * 0.6 + i * 4} ${sx + 90 + i * 8},${cy + bh * 0.4 + i * 7}`} stroke={i % 2 ? accent : fin} strokeWidth={3} fill="none" strokeLinecap="round" />);
  else if (v === 'coelacanth')
    finEls.push(
      <path key="lobe" className="fx-fin" style={{ transformOrigin: `${sx + 48}px ${cy + bh * 0.2}px` }} d={`M${sx + 46},${cy + bh * 0.2} q10,${bh * 0.5} 28,${bh * 0.55} q-6,-${bh * 0.3} -20,-${bh * 0.55}z`} fill={fin} stroke={stroke} strokeWidth={1.2} />,
      <path key="lobe2" d={`M${sx + 100},${cy + bh * 0.38} q8,${bh * 0.35} 24,${bh * 0.32} q-6,-${bh * 0.2} -16,-${bh * 0.36}z`} fill={fin} stroke={stroke} strokeWidth={1.2} />,
    );
  else if (v !== 'tripod')
    finEls.push(<path key="pec" className="fx-fin" style={{ transformOrigin: `${sx + 44}px ${cy + bh * 0.08}px` }} d={`M${sx + 44},${cy + bh * 0.08} q14,${bh * 0.12 + 4} 24,${bh * 0.28 + 6} q-14,-2 -24,-${bh * 0.28 + 6}z`} fill={shade(fin, 0.12)} stroke={stroke} strokeWidth={1.1} opacity={0.9} />);
  // anal fin
  if (!isTadpole && v !== 'hatchet')
    finEls.push(<path key="anal" d={`M${sx + 100},${cy + bh * 0.42} q10,${bh * 0.25} 22,${bh * 0.2} q-6,-${bh * 0.12} -6,-${bh * 0.3}z`} fill={fin} stroke={stroke} strokeWidth={1.1} />);
  if (v === 'tripod') {
    finEls.push(
      <path key="leg1" d={`M${sx + 50},${cy + bh * 0.3} L${sx + 40},${cy + bh * 0.4 + 62}`} stroke={fin} strokeWidth={2} />,
      <path key="leg2" d={`M${sx + 56},${cy + bh * 0.3} L${sx + 72},${cy + bh * 0.4 + 62}`} stroke={fin} strokeWidth={2} />,
      <path key="leg3" d={`M${x1 + 2},${cy + 2} Q${x1 + 20},${cy + 30} ${x1 + 26},${cy + bh * 0.4 + 62}`} stroke={fin} strokeWidth={2} fill="none" />,
      <path key="pecr" d={`M${sx + 36},${cy - 4} q-6,-26 -2,-46 M${sx + 38},${cy - 4} q2,-26 10,-44`} stroke={fin} strokeWidth={1.2} fill="none" />,
    );
  }

  const bodyFill = `url(#${id}b)`;

  return {
    w: W + (isTadpole ? 20 : 0),
    h: H,
    body: (
      <g opacity={translucent}>
        <defs>
          <BodyGrad id={id + 'b'} top={p.body} bottom={belly} />
          <RadialGlowDef id={id + 'g'} color={glow} />
        </defs>
        {dorsal && <path className="fx-dorsal" d={dorsal} fill={fin} stroke={stroke} strokeWidth={1.2} opacity={0.95} />}
        {isTadpole && (
          <path d={`M${sx + 70},${cy - bh * 0.45} C${sx + 100},${cy - bh * 0.35} ${x1 + 20},${cy - 8} ${x1 + 48},${cy} C${x1 + 20},${cy + 8} ${sx + 100},${cy + bh * 0.35} ${sx + 75},${cy + bh * 0.45}`} fill={shade(fin, 0.1)} stroke={stroke} strokeWidth={1} opacity={0.6} />
        )}
        {tail && (
          <g className="fx-tail" style={{ transformOrigin: `${x1}px ${cy}px` }}>
            <path d={tail} fill={fin} stroke={stroke} strokeWidth={sw} />
          </g>
        )}
        <path d={body} fill={bodyFill} stroke={stroke} strokeWidth={sw} />
        <clipPath id={id + 'clip'}>
          <path d={body} />
        </clipPath>
        <g clipPath={`url(#${id}clip)`}>{patterns}</g>
        {v === 'swordfish' && <path d={`M${sx + 2},${cy - 3} L${sx - 46},${cy - 1} L${sx + 2},${cy + 3}Z`} fill={shade(p.body, -0.1)} stroke={stroke} strokeWidth={1} />}
        {v === 'parrot' && <path d={`M${sx + 22},${cy - bh * 0.42} q-8,${bh * 0.42} 0,${bh * 0.84}`} stroke={shade(accent, 0)} strokeWidth={2} fill="none" opacity={0.6} />}
        {/* gill line */}
        {v !== 'blob' && v !== 'snailfish' && <path d={`M${eyeX + eyeR + 8},${cy - bh * 0.28} q6,${bh * 0.28} 0,${bh * 0.52}`} stroke={shade(p.body, -0.3)} strokeWidth={1.2} fill="none" opacity={0.6} />}
        {/* soft highlight */}
        <path d={`M${sx + 26},${cy - bh * 0.36} Q${sx + 80},${cy - bh * 0.5} ${sx + 120},${cy - bh * 0.3}`} stroke="#fff" strokeOpacity={0.28} strokeWidth={Math.max(2, bh * 0.08)} fill="none" strokeLinecap="round" />
        {finEls}
        {photophores}
        {a.barbel && (
          <g>
            <path d={`M${sx + 8},${cy + bh * 0.3} q-6,22 6,40`} stroke={shade(p.body, -0.2)} strokeWidth={1.4} fill="none" />
            <Glow x={sx + 14} y={cy + bh * 0.3 + 40} r={6} gid={id + 'g'} className="lure" />
          </g>
        )}
        {mouth}
        {v === 'barreleye' ? (
          <g>
            <path d={`M${sx + 4},${cy - bh * 0.3} C${sx + 4},${cy - bh * 1.2} ${sx + 70},${cy - bh * 1.2} ${sx + 74},${cy - bh * 0.3}`} fill="#cfefff" fillOpacity={0.28} stroke="#bfe6ff" strokeWidth={1.2} />
            <Eye x={sx + 28} y={cy - bh * 0.62} r={6} tube />
            <Eye x={sx + 44} y={cy - bh * 0.6} r={6} tube />
            <circle cx={sx + 14} cy={cy - bh * 0.05} r={2} fill="#222" />
            <circle cx={sx + 24} cy={cy - bh * 0.05} r={2} fill="#222" />
          </g>
        ) : (
          <Eye x={eyeX} y={eyeY} r={eyeR} iris={a.eye === 'big' && p.glow ? '#0b1630' : undefined} />
        )}
      </g>
    ),
  };
}
