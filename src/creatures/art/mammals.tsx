import type { CetaceanArt, PinnipedArt, TurtleArt } from '../../data/schema';
import { BodyGrad, Eye, outlineOf, rng, shade, type Ctx, type Rendered } from './util';

/* ============================== WHALES & DOLPHINS ============================== */
export function renderCetacean(a: CetaceanArt, c: Ctx): Rendered {
  const p = a.palette;
  const v = a.variant;
  const id = c.id;
  const stroke = outlineOf(p.body);
  const belly = p.belly ?? shade(p.body, 0.55);
  const r = rng(id);
  const W = v === 'blue' ? 300 : 260;
  const H = v === 'humpback' ? 150 : 120;
  const cy = 60;
  const long = v === 'blue' || v === 'humpback' || v === 'gray';
  const t = v === 'sperm' ? 26 : v === 'blue' ? 18 : v === 'dolphin' ? 17 : v === 'beaked' ? 17 : v === 'beluga' || v === 'narwhal' ? 21 : 22;
  const nose = v === 'narwhal' ? 50 : 18;
  const x1 = W - 52;
  let body: string;
  if (v === 'sperm') {
    body = `M${nose},${cy - t * 0.9} C${nose},${cy - t * 1.2} ${nose + 70},${cy - t * 1.15} ${nose + 100},${cy - t * 0.95} C${nose + 150},${cy - t * 0.7} ${x1 - 20},${cy - t * 0.3} ${x1},${cy - t * 0.14} L${x1},${cy + t * 0.14} C${x1 - 30},${cy + t * 0.4} ${nose + 120},${cy + t * 0.9} ${nose + 70},${cy + t * 0.85} L${nose + 40},${cy + t * 0.5} L${nose + 8},${cy + t * 0.55} C${nose},${cy + t * 0.2} ${nose},${cy - t * 0.5} ${nose},${cy - t * 0.9}Z`;
  } else if (v === 'dolphin' || v === 'beaked') {
    const beak = v === 'beaked' ? 10 : 14;
    body = `M${nose},${cy + 2} L${nose + beak},${cy - 2} C${nose + beak + 6},${cy - t * 1.05} ${nose + 60},${cy - t * 1.15} ${nose + 90},${cy - t * 1.0} C${nose + 140},${cy - t * 0.8} ${x1 - 25},${cy - t * 0.3} ${x1},${cy - t * 0.12} L${x1},${cy + t * 0.12} C${x1 - 30},${cy + t * 0.45} ${nose + 120},${cy + t * 0.95} ${nose + 70},${cy + t * 0.92} C${nose + 40},${cy + t * 0.85} ${nose + 24},${cy + t * 0.5} ${nose + beak},${cy + 5} L${nose},${cy + 4}Z`;
  } else {
    const blunt = v === 'beluga' || v === 'narwhal' ? 1.1 : v === 'orca' ? 0.9 : 0.75;
    body = `M${nose},${cy + 2} C${nose},${cy - t * blunt} ${nose + 40},${cy - t * 1.12} ${nose + 90},${cy - t} C${nose + (long ? 170 : 140)},${cy - t * 0.75} ${x1 - 25},${cy - t * 0.3} ${x1},${cy - t * 0.12} L${x1},${cy + t * 0.12} C${x1 - 30},${cy + t * 0.45} ${nose + 120},${cy + t} ${nose + 70},${cy + t * 0.98} C${nose + 30},${cy + t * 0.92} ${nose + 2},${cy + t * 0.55} ${nose},${cy + 2}Z`;
  }
  const fluke = `M${x1 - 2},${cy} C${x1 + 10},${cy - 6} ${x1 + 24},${cy - 22} ${x1 + 42},${cy - 26} C${x1 + 36},${cy - 10} ${x1 + 34},${cy - 4} ${x1 + 30},${cy} C${x1 + 34},${cy + 4} ${x1 + 36},${cy + 10} ${x1 + 42},${cy + 26} C${x1 + 24},${cy + 22} ${x1 + 10},${cy + 6} ${x1 - 2},${cy}Z`;
  const dX = v === 'blue' ? x1 - 50 : v === 'humpback' ? x1 - 60 : v === 'sperm' ? x1 - 60 : nose + 100;
  const dorsal =
    v === 'beluga' || v === 'narwhal'
      ? null
      : v === 'orca'
        ? `M${dX - 8},${cy - t * 0.85} C${dX - 2},${cy - t * 2} ${dX + 4},${cy - t * 2.6} ${dX + 6},${cy - t * 2.8} C${dX + 10},${cy - t * 2} ${dX + 14},${cy - t} ${dX + 22},${cy - t * 0.7}Z`
        : v === 'dolphin' || v === 'beaked'
          ? `M${dX - 8},${cy - t * 0.9} C${dX},${cy - t * 1.6} ${dX + 10},${cy - t * 1.9} ${dX + 20},${cy - t * 2} C${dX + 14},${cy - t * 1.4} ${dX + 16},${cy - t} ${dX + 26},${cy - t * 0.72}Z`
          : `M${dX - 6},${cy - t * 0.6} C${dX},${cy - t * 1.05} ${dX + 6},${cy - t * 1.15} ${dX + 10},${cy - t * 1.2} C${dX + 10},${cy - t * 0.9} ${dX + 12},${cy - t * 0.6} ${dX + 18},${cy - t * 0.45}Z`;
  const flipLen = v === 'humpback' ? 70 : 26;
  const flipper = `M${nose + 64},${cy + t * 0.5} C${nose + 70},${cy + t * 0.5 + flipLen * 0.5} ${nose + 80},${cy + t * 0.5 + flipLen} ${nose + 92},${cy + t * 0.5 + flipLen} C${nose + 92},${cy + t * 0.5 + flipLen * 0.5} ${nose + 88},${cy + t * 0.6} ${nose + 84},${cy + t * 0.4}Z`;

  const marks: JSX.Element[] = [];
  if (v === 'orca') {
    marks.push(
      <path key="patch" d={`M${nose + 30},${cy - t * 0.45} q10,-6 22,-2 q-6,8 -22,2z`} fill="#fff" />,
      <path key="belly" d={`M${nose + 8},${cy + t * 0.5} C${nose + 40},${cy + t * 0.6} ${nose + 90},${cy + t * 0.5} ${nose + 130},${cy + t * 0.3} C${nose + 110},${cy + t * 0.85} ${nose + 40},${cy + t} ${nose + 8},${cy + t * 0.5}Z`} fill="#fff" />,
      <path key="saddle" d={`M${dX - 10},${cy - t * 0.78} q16,4 36,-1 q-14,8 -36,1z`} fill="#c8d0d8" opacity={0.85} />,
    );
  }
  if (v === 'blue' || v === 'gray' || v === 'humpback')
    for (let i = 0; i < 26; i++)
      marks.push(<ellipse key={'m' + i} cx={nose + 50 + r() * (x1 - nose - 70)} cy={cy - t * 0.6 + r() * t * 0.9} rx={2 + r() * 3} ry={1 + r() * 1.5} fill={shade(p.body, 0.3)} opacity={0.45} />);
  if (v === 'blue' || v === 'humpback')
    for (let i = 0; i < 6; i++) marks.push(<path key={'pl' + i} d={`M${nose + 6 + i * 3},${cy + t * 0.38 + i * 1.5} Q${nose + 50},${cy + t * 0.6 + i * 2.2} ${nose + 90},${cy + t * 0.55 + i}`} stroke={shade(belly, -0.25)} strokeWidth={0.9} fill="none" opacity={0.8} />);
  if (v === 'sperm')
    for (let i = 0; i < 12; i++) marks.push(<path key={'w' + i} d={`M${nose + 90 + i * 8},${cy - t * 0.5 + r() * 10} q3,6 0,12`} stroke={shade(p.body, -0.25)} strokeWidth={1} fill="none" opacity={0.6} />);
  if (v === 'humpback')
    for (let i = 0; i < 5; i++) marks.push(<circle key={'k' + i} cx={nose + 8 + i * 6} cy={cy - t * 0.55 + i * 0.5} r={1.6} fill={shade(p.body, -0.2)} />);

  const eyeX = v === 'sperm' ? nose + 88 : nose + (v === 'dolphin' ? 36 : v === 'blue' ? 52 : 40);
  const eyeY = v === 'sperm' ? cy + t * 0.25 : cy + t * 0.05;

  return {
    w: W,
    h: H,
    body: (
      <g>
        <defs>
          <BodyGrad id={id + 'b'} top={p.body} bottom={belly} />
        </defs>
        {dorsal && <path d={dorsal} fill={p.fin ?? p.body} stroke={stroke} strokeWidth={1.4} />}
        <g className="fx-fluke" style={{ transformOrigin: `${x1}px ${cy}px` }}>
          <path d={fluke} fill={p.fin ?? p.body} stroke={stroke} strokeWidth={1.4} />
        </g>
        <path d={body} fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.6} />
        {marks}
        <path d={`M${nose + 30},${cy - t * 0.62} Q${nose + 110},${cy - t * 1.0} ${x1 - 30},${cy - t * 0.3}`} stroke="#fff" strokeOpacity={0.22} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        {v === 'narwhal' && <path d={`M${nose + 4},${cy - 2} L${nose - 48},${cy - 10}`} stroke="#efe7d2" strokeWidth={4} strokeLinecap="round" />}
        {v === 'narwhal' &&
          Array.from({ length: 8 }, (_, i) => <line key={i} x1={nose - 42 + i * 6} y1={cy - 11 + i * 0.95} x2={nose - 40 + i * 6} y2={cy - 7 + i * 0.95} stroke="#b9ab8a" strokeWidth={0.8} />)}
        <path className="fx-fin" style={{ transformOrigin: `${nose + 70}px ${cy + t * 0.5}px` }} d={flipper} fill={v === 'humpback' ? '#e9eef2' : p.fin ?? shade(p.body, -0.05)} stroke={stroke} strokeWidth={1.3} />
        <path d={`M${nose + 4},${cy + 6} Q${nose + 30},${cy + (v === 'dolphin' ? 8 : 12)} ${nose + 52},${cy + 8}`} stroke={stroke} strokeWidth={1.4} fill="none" strokeLinecap="round" opacity={v === 'sperm' ? 0 : 0.8} />
        <Eye x={eyeX} y={eyeY} r={v === 'blue' || v === 'humpback' ? 3 : 3.6} />
        {/* blowhole */}
        <ellipse cx={v === 'sperm' ? nose + 8 : nose + 54} cy={cy - t * (v === 'sperm' ? 1.0 : 1.0) + 1} rx={3} ry={1.2} fill={shade(p.body, -0.4)} />
        <g className="spout" style={{ transformOrigin: `${v === 'sperm' ? nose + 8 : nose + 54}px ${cy - t}px` }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={(v === 'sperm' ? nose + 4 : nose + 54) + (i - 2) * 6} cy={cy - t - 16 - (i % 2) * 8} r={5 + (i % 3)} fill="#eaf6ff" opacity={0.85} />
          ))}
        </g>
      </g>
    ),
  };
}

/* ============================== SEALS, OTTERS, PENGUINS, DUGONGS ============================== */
export function renderPinniped(a: PinnipedArt, c: Ctx): Rendered {
  const p = a.palette;
  const v = a.variant;
  const id = c.id;
  const stroke = outlineOf(p.body);
  const belly = p.belly ?? shade(p.body, 0.4);
  const r = rng(id);

  if (v === 'otter') {
    // Floating on its back, holding a shell — the classic sea otter pose.
    return {
      w: 200,
      h: 110,
      body: (
        <g className="fx-bob">
          <defs>
            <BodyGrad id={id + 'b'} top={shade(p.body, 0.1)} bottom={p.body} />
          </defs>
          <path d="M40,60 C40,40 70,34 110,36 C150,38 168,48 172,58 C176,70 150,76 110,76 C70,76 40,74 40,60Z" fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.6} />
          <path d="M168,56 q20,-4 26,6 q-12,6 -24,4z" fill={p.body} stroke={stroke} strokeWidth={1.3} />
          <path d="M150,72 q10,14 22,12 q-6,-10 -14,-16z" fill={shade(p.body, -0.1)} stroke={stroke} strokeWidth={1.2} />
          <circle cx="40" cy="50" r="22" fill={shade(p.body, 0.35)} stroke={stroke} strokeWidth={1.6} />
          <circle cx="34" cy="38" r="5" fill={shade(p.body, 0.1)} stroke={stroke} strokeWidth={1} />
          <circle cx="56" cy="36" r="5" fill={shade(p.body, 0.1)} stroke={stroke} strokeWidth={1} />
          <ellipse cx="36" cy="58" rx="9" ry="7" fill={shade(p.body, 0.6)} />
          <ellipse cx="34" cy="55" rx="3.5" ry="2.5" fill="#2b1d17" />
          <path d="M34,59 q-3,4 -6,2 M34,59 q3,4 6,2" stroke="#2b1d17" strokeWidth={1} fill="none" />
          <path d="M24,56 l-10,-2 M24,59 l-10,2 M44,56 l10,-3 M44,59 l10,1" stroke="#ffffff" strokeWidth={0.7} opacity={0.8} />
          <Eye x={30} y={46} r={3} />
          <Eye x={46} y={45} r={3} />
          <g className="fx-paws">
            <ellipse cx="70" cy="44" rx="12" ry="7" fill="#c9a77c" stroke="#7b5d3b" strokeWidth={1} />
            <path d="M62,44 q8,-6 16,0" stroke="#7b5d3b" strokeWidth={0.8} fill="none" />
            <ellipse cx="64" cy="50" rx="6" ry="4" fill={p.body} stroke={stroke} strokeWidth={1} />
            <ellipse cx="78" cy="50" rx="6" ry="4" fill={p.body} stroke={stroke} strokeWidth={1} />
          </g>
          <path d="M20,78 Q100,70 190,78" stroke="#bfefff" strokeWidth={2} opacity={0.6} fill="none" />
        </g>
      ),
    };
  }

  if (v === 'penguin') {
    return {
      w: 200,
      h: 90,
      body: (
        <g>
          <path d="M20,44 C24,28 60,24 110,28 C150,32 172,40 180,46 C172,52 150,60 110,62 C60,64 24,60 20,44Z" fill="#1d2430" stroke="#0a0d12" strokeWidth={1.6} />
          <path d="M30,48 C50,58 110,62 170,48 C150,58 110,62 70,60 C50,58 36,54 30,48Z" fill="#f6f4ee" />
          <path d="M40,34 q10,-4 20,4 q-8,6 -20,-4z" fill="#f5b52a" opacity={0.9} />
          <path d="M20,44 L6,46 L20,48Z" fill="#e2603a" />
          <path className="fx-fin" style={{ transformOrigin: '80px 44px' }} d="M80,44 C96,56 120,70 140,72 C124,62 104,52 90,42Z" fill="#1d2430" stroke="#0a0d12" strokeWidth={1.2} />
          <path d="M180,46 l14,-6 l-2,8 l4,6z" fill="#e2603a" />
          <Eye x={30} y={40} r={2.6} />
        </g>
      ),
    };
  }

  const W = 230;
  const H = 100;
  const cy = 52;
  const t = v === 'elephant-seal' ? 26 : v === 'dugong' ? 24 : 20;
  const body = `M18,${cy} C18,${cy - t * 0.9} 46,${cy - t * 1.05} 80,${cy - t} C130,${cy - t * 0.95} 170,${cy - t * 0.55} 190,${cy - t * 0.2} L190,${cy + t * 0.2} C170,${cy + t * 0.6} 130,${cy + t} 80,${cy + t} C46,${cy + t} 18,${cy + t * 0.8} 18,${cy}Z`;
  const tail =
    v === 'dugong'
      ? `M186,${cy} C196,${cy - 6} 206,${cy - 18} 222,${cy - 22} C216,${cy - 6} 216,${cy + 6} 222,${cy + 22} C206,${cy + 18} 196,${cy + 6} 186,${cy}Z`
      : `M186,${cy - 4} C200,${cy - 18} 214,${cy - 22} 224,${cy - 18} C214,${cy - 8} 206,${cy} 210,${cy + 2} C206,${cy + 4} 214,${cy + 12} 224,${cy + 18} C214,${cy + 22} 200,${cy + 18} 186,${cy + 4}Z`;
  return {
    w: W,
    h: H,
    body: (
      <g>
        <defs>
          <BodyGrad id={id + 'b'} top={p.body} bottom={belly} />
        </defs>
        <g className="fx-tail" style={{ transformOrigin: `186px ${cy}px` }}>
          <path d={tail} fill={shade(p.body, -0.08)} stroke={stroke} strokeWidth={1.4} />
        </g>
        <path d={body} fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.6} />
        {v === 'seal' &&
          Array.from({ length: 30 }, (_, i) => <circle key={i} cx={40 + r() * 140} cy={cy - t * 0.7 + r() * t * 1.2} r={1 + r() * 2} fill={p.accent ?? shade(p.body, -0.35)} opacity={0.7} />)}
        <path className="fx-fin" style={{ transformOrigin: `70px ${cy + t * 0.6}px` }} d={`M66,${cy + t * 0.6} C70,${cy + t + 10} 80,${cy + t + 18} 92,${cy + t + 16} C88,${cy + t + 4} 84,${cy + t * 0.7} 80,${cy + t * 0.5}Z`} fill={shade(p.body, -0.1)} stroke={stroke} strokeWidth={1.2} />
        {v === 'elephant-seal' && <path d={`M14,${cy - 6} C4,${cy - 2} 2,${cy + 14} 12,${cy + 18} C18,${cy + 12} 20,${cy + 4} 20,${cy - 4}Z`} fill={shade(p.body, -0.12)} stroke={stroke} strokeWidth={1.2} />}
        {v === 'dugong' ? (
          <path d={`M18,${cy} q-6,10 2,18 q10,2 14,-8z`} fill={shade(p.body, -0.05)} stroke={stroke} strokeWidth={1.2} />
        ) : (
          <g>
            <ellipse cx={20} cy={cy + 2} rx={3} ry={2.2} fill="#2a2421" />
            <path d="M22,0" />
            <path d={`M24,${cy + 4} l-12,2 M24,${cy + 6} l-11,6 M26,${cy + 4} l-8,-4`} stroke="#eee" strokeWidth={0.6} opacity={0.7} />
          </g>
        )}
        <Eye x={v === 'dugong' ? 36 : 34} y={cy - t * 0.3} r={v === 'dugong' ? 2.6 : 5} iris="#1a1410" />
        <path d={`M40,${cy - t * 0.62} Q100,${cy - t * 1.0} 160,${cy - t * 0.45}`} stroke="#fff" strokeOpacity={0.2} strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
    ),
  };
}

/* ============================== TURTLES (3/4 top view) ============================== */
export function renderTurtle(a: TurtleArt, c: Ctx): Rendered {
  const p = a.palette;
  const v = a.variant;
  const id = c.id;
  const stroke = outlineOf(p.body);
  const accent = p.accent ?? shade(p.body, -0.25);
  const skin = p.fin ?? shade(p.body, 0.2);
  const cx = 110;
  const cy = 70;
  const scutes =
    v === 'leatherback'
      ? [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${cx - 52 + i * 4},${cy - 24 + i * 12} Q${cx},${cy - 30 + i * 12} ${cx + 60 - i * 4},${cy - 20 + i * 10}`} stroke={accent} strokeWidth={1.6} fill="none" opacity={0.8} />)
      : [
          <path key="c" d={`M${cx - 20},${cy - 18} L${cx + 6},${cy - 22} L${cx + 26},${cy - 10} L${cx + 20},${cy + 12} L${cx - 6},${cy + 16} L${cx - 26},${cy + 4}Z`} fill="none" stroke={accent} strokeWidth={1.6} />,
          ...[
            [cx - 48, cy - 8, cx - 26, cy + 4],
            [cx - 36, cy - 30, cx - 20, cy - 18],
            [cx + 6, cy - 22, cx + 12, cy - 40],
            [cx + 26, cy - 10, cx + 52, cy - 18],
            [cx + 20, cy + 12, cx + 44, cy + 22],
            [cx - 6, cy + 16, cx - 12, cy + 36],
          ].map(([x1, y1, x2, y2], i) => <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={accent} strokeWidth={1.4} />),
        ];
  return {
    w: 230,
    h: 140,
    body: (
      <g>
        <defs>
          <radialGradient id={id + 'b'} cx="0.45" cy="0.35" r="0.75">
            <stop offset="0" stopColor={shade(p.body, 0.25)} />
            <stop offset="1" stopColor={shade(p.body, -0.15)} />
          </radialGradient>
        </defs>
        <g className="turtle-flipper-f">
          <path d={`M${cx - 30},${cy - 26} C${cx - 50},${cy - 60} ${cx - 30},${cy - 70} ${cx - 4},${cy - 64} C${cx - 14},${cy - 52} ${cx - 16},${cy - 40} ${cx - 10},${cy - 30}Z`} fill={skin} stroke={stroke} strokeWidth={1.3} />
          <path d={`M${cx - 30},${cy + 26} C${cx - 50},${cy + 60} ${cx - 30},${cy + 70} ${cx - 4},${cy + 64} C${cx - 14},${cy + 52} ${cx - 16},${cy + 40} ${cx - 10},${cy + 30}Z`} fill={skin} stroke={stroke} strokeWidth={1.3} />
        </g>
        <path d={`M${cx + 40},${cy - 22} q20,-10 24,-2 q-8,10 -20,10z M${cx + 40},${cy + 22} q20,10 24,2 q-8,-10 -20,-10z`} fill={skin} stroke={stroke} strokeWidth={1.2} />
        <path d={`M${cx + 58},${cy} l14,-3 l-1,6z`} fill={skin} stroke={stroke} strokeWidth={1} />
        <ellipse cx={cx} cy={cy} rx={64} ry={42} fill={`url(#${id}b)`} stroke={stroke} strokeWidth={1.8} />
        {scutes}
        <ellipse cx={cx - 64} cy={cy} rx={18} ry={14} fill={skin} stroke={stroke} strokeWidth={1.4} />
        {v !== 'leatherback' && <path d={`M${cx - 74},${cy - 6} l6,-2 l4,6 l-6,4z M${cx - 66},${cy + 6} l6,0 l2,5 l-6,1z`} fill={accent} opacity={0.6} />}
        {v === 'hawksbill' && <path d={`M${cx - 82},${cy - 2} q-6,4 0,6`} stroke={stroke} strokeWidth={1.5} fill="none" />}
        <Eye x={cx - 72} y={cy - 6} r={3} />
        <Eye x={cx - 72} y={cy + 6} r={3} />
        <path d={`M${cx - 40},${cy - 26} Q${cx},${cy - 40} ${cx + 30},${cy - 30}`} stroke="#fff" strokeOpacity={0.25} strokeWidth={4} fill="none" strokeLinecap="round" />
      </g>
    ),
  };
}
