import { memo } from 'react';
import { depthToDocY } from '../lib/depthMap';
import { rng, smoothPath } from '../creatures/art/util';
import { MAX_DEPTH } from '../data/zones';

/**
 * Scenery placed in document space: rock walls, reefs, kelp, vents, a whale
 * fall, a shipwreck, trench walls and the Challenger Deep floor.
 * Everything is chunked so off-screen pieces can be skipped.
 */
export interface FeatureItem {
  key: string;
  top: number;
  height: number;
  render: () => JSX.Element;
}

interface WallSpec {
  id: string;
  side: 'left' | 'right';
  from: number;
  to: number;
  width: (depth: number) => number; // fraction of vw
  color: string;
  edge: string;
  deco?: 'reef' | 'kelp' | 'slope' | 'trench';
}

const WALLS: WallSpec[] = [
  { id: 'shelf', side: 'left', from: 0, to: 230, width: (d) => (d < 30 ? 0.11 : d < 200 ? 0.1 - (d - 30) * 0.0002 : 0.06), color: '#2c6f86', edge: '#5fb4c4', deco: 'reef' },
  { id: 'kelp-rock', side: 'right', from: 0, to: 60, width: () => 0.07, color: '#2f7a7a', edge: '#6ec2b8', deco: 'kelp' },
  { id: 'slope', side: 'right', from: 260, to: 1100, width: (d) => 0.06 + Math.min(0.06, (d - 260) / 9000), color: '#0d3354', edge: '#235c80', deco: 'slope' },
  { id: 'trench-l', side: 'left', from: 6000, to: MAX_DEPTH, width: (d) => 0.05 + ((d - 6000) / (MAX_DEPTH - 6000)) * 0.17, color: '#060c18', edge: '#1a2c44', deco: 'trench' },
  { id: 'trench-r', side: 'right', from: 6100, to: MAX_DEPTH, width: (d) => 0.05 + ((d - 6100) / (MAX_DEPTH - 6100)) * 0.15, color: '#050a14', edge: '#16263c', deco: 'trench' },
];

function wallChunks(w: WallSpec, vw: number, vh: number): FeatureItem[] {
  const items: FeatureItem[] = [];
  const y0 = depthToDocY(w.from, vh);
  const y1 = depthToDocY(w.to, vh);
  const chunk = vh * 0.75;
  const n = Math.ceil((y1 - y0) / chunk);
  for (let i = 0; i < n; i++) {
    const top = y0 + i * chunk;
    const h = Math.min(chunk, y1 - top);
    const r = rng(w.id + i);
    const steps = 6;
    const ptsEdge: [number, number][] = [];
    for (let k = 0; k <= steps; k++) {
      const yy = (k / steps) * h;
      // depth at this y for width function (approx linear inside chunk)
      const frac = (top + yy - y0) / (y1 - y0);
      const d = w.from + frac * (w.to - w.from);
      const jitter = k === 0 || k === steps ? 0 : (r() - 0.5) * vw * 0.025;
      ptsEdge.push([w.width(d) * vw + jitter, yy]);
    }
    const W = Math.max(...ptsEdge.map((p) => p[0])) + vw * 0.04;
    const mirror = (x: number) => (w.side === 'left' ? x : W - x);
    const edgePath = smoothPath(ptsEdge.map(([x, y]) => [mirror(x), y] as [number, number]), false, 0.6);
    const outer = w.side === 'left' ? `L0,${h} L0,0 Z` : `L${W},${h} L${W},0 Z`;
    const fill = `${edgePath} ${outer}`;
    const decos: JSX.Element[] = [];
    if (w.deco === 'reef') {
      for (let k = 0; k < 5; k++) {
        const yy = r() * h;
        const ex = ptsEdge[Math.min(steps, Math.round((yy / h) * steps))][0];
        const hue = ['#ff7f6b', '#ffb84d', '#c86bd8', '#ff5d8f', '#f2d16b'][Math.floor(r() * 5)];
        const d = (top + yy - y0) / (y1 - y0);
        const fade = Math.max(0.15, 1 - d * 1.4);
        if (r() < 0.5)
          decos.push(
            <g key={k} opacity={fade} transform={`translate(${mirror(ex - 6)},${yy})`}>
              {[0, 1, 2, 3].map((j) => (
                <path key={j} d={`M0,0 q${(w.side === 'left' ? 1 : -1) * (10 + j * 6)},${-10 - j * 5} ${(w.side === 'left' ? 1 : -1) * (14 + j * 8)},${-24 - j * 4}`} stroke={hue} strokeWidth={4} fill="none" strokeLinecap="round" />
              ))}
            </g>,
          );
        else {
          const rx = 14 + r() * 10;
          const cx = mirror(ex - 4);
          decos.push(
            <g key={k} opacity={fade * 0.95}>
              <path d={`M${cx - rx},${yy} a${rx},${rx * 0.75} 0 0 1 ${rx * 2},0 z`} fill={hue} />
              <path d={`M${cx - rx * 0.7},${yy - 3} q${rx * 0.35},-6 ${rx * 0.7},0 t${rx * 0.7},0`} stroke="rgba(0,0,0,0.25)" strokeWidth={1.5} fill="none" />
              <path d={`M${cx - rx * 0.5},${yy - rx * 0.4} q${rx * 0.25},-4 ${rx * 0.5},0 t${rx * 0.5},0`} stroke="rgba(0,0,0,0.2)" strokeWidth={1.5} fill="none" />
            </g>,
          );
        }
      }
    }
    if (w.deco === 'kelp' && i < 3) {
      for (let k = 0; k < 4; k++) {
        const x = mirror(ptsEdge[3][0] - 10 - k * 14);
        const base = h;
        decos.push(
          <path key={k} className="fx-sway kelp" style={{ transformOrigin: `${x}px ${base}px` }} d={`M${x},${base} C${x - 20},${base * 0.6} ${x + 20},${base * 0.3} ${x - 6},0`} stroke="#4f9a4a" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.9} />,
        );
      }
    }
    if (w.deco === 'slope' || w.deco === 'trench') {
      for (let k = 0; k < 3; k++) {
        const yy = r() * h;
        decos.push(<path key={k} d={`M${mirror(0)},${yy} L${mirror(ptsEdge[3][0] * 0.7)},${yy + 18}`} stroke={w.edge} strokeWidth={1.5} opacity={0.4} />);
      }
    }
    items.push({
      key: `${w.id}-${i}`,
      top,
      height: h,
      render: () => (
        <svg className={`wall ${w.side}`} width={W} height={h} viewBox={`0 0 ${W} ${h}`} preserveAspectRatio="none" style={{ [w.side]: 0 }} aria-hidden="true">
          <path d={fill} fill={w.color} />
          <path d={edgePath} stroke={w.edge} strokeWidth={3} fill="none" opacity={0.7} />
          {decos}
        </svg>
      ),
    });
  }
  return items;
}

/* ---------------- one-off set pieces ---------------- */

const Vents = memo(function Vents() {
  return (
    <svg viewBox="0 0 360 300" className="setpiece" aria-hidden="true">
      <defs>
        <radialGradient id="ventGlow">
          <stop offset="0" stopColor="#ff9a3c" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ff9a3c" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d="M0,300 L0,250 Q60,232 120,244 T240,240 T360,248 L360,300Z" fill="#141018" />
      {[
        [70, 150],
        [150, 90],
        [250, 130],
      ].map(([x, top], i) => (
        <g key={i}>
          <ellipse cx={x} cy={top + 6} rx="30" ry="18" fill="url(#ventGlow)" />
          <g className="smoke" style={{ animationDelay: `${i * 1.3}s` }}>
            {[0, 1, 2, 3].map((k) => (
              <circle key={k} cx={x + (k % 2 ? 8 : -6)} cy={top - 18 - k * 22} r={10 + k * 6} fill="#1b1720" opacity={0.75 - k * 0.15} />
            ))}
          </g>
          <path d={`M${x - 14},250 L${x - 9},${top + 20} L${x - 6},${top} L${x + 6},${top} L${x + 9},${top + 24} L${x + 16},250Z`} fill="#2b2026" stroke="#4a3436" strokeWidth="1.5" />
          <path d={`M${x - 8},${top + 40} l16,6 M${x - 10},${top + 80} l20,4`} stroke="#5a4038" strokeWidth="2" />
        </g>
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <g key={'t' + i}>
          <path d={`M${190 + i * 7},248 q-2,-22 1,-40`} stroke="#efe9dc" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx={191 + i * 7} cy={206 - (i % 3) * 3} rx="4" ry="6" fill="#e2263b" className="fx-sway" style={{ transformOrigin: `${191 + i * 7}px 210px` }} />
        </g>
      ))}
    </svg>
  );
});

const WhaleFall = memo(function WhaleFall() {
  return (
    <svg viewBox="0 0 420 160" className="setpiece" aria-hidden="true">
      <path d="M0,160 L0,120 Q100,100 210,112 T420,118 L420,160Z" fill="#0d1420" />
      <g fill="#d9d2c0" opacity="0.9">
        <path d="M40,108 q30,-26 70,-10 q-30,4 -70,10z" />
        {Array.from({ length: 16 }, (_, i) => (
          <g key={i}>
            <rect x={110 + i * 15} y={103 - Math.sin(i / 3) * 2} width="8" height="7" rx="2" />
            {i < 10 && <path d={`M${114 + i * 15},104 q-6,-24 4,-38`} stroke="#cfc6b2" strokeWidth="3" fill="none" />}
          </g>
        ))}
        <path d="M352,104 l30,-8 l-6,10 l6,10z" />
      </g>
      {Array.from({ length: 22 }, (_, i) => (
        <circle key={'b' + i} cx={120 + ((i * 37) % 220)} cy={100 - ((i * 13) % 26)} r="1.6" fill="#ff7a7a" opacity="0.8" />
      ))}
    </svg>
  );
});

const Titanic = memo(function Titanic() {
  return (
    <svg viewBox="0 0 420 200" className="setpiece" aria-hidden="true">
      <path d="M0,200 L0,170 Q120,150 240,164 T420,160 L420,200Z" fill="#0b111c" />
      <path d="M40,170 L60,96 L300,96 L330,70 L360,72 L352,170Z" fill="#1d2a36" stroke="#3a4b5a" strokeWidth="2" />
      <path d="M60,96 L300,96 L296,84 L70,84Z" fill="#26343f" />
      {Array.from({ length: 14 }, (_, i) => (
        <circle key={i} cx={80 + i * 17} cy={120} r="3.5" fill="#0b111c" stroke="#4a5b6a" />
      ))}
      <rect x="140" y="58" width="18" height="26" fill="#2f3b45" />
      <rect x="190" y="62" width="18" height="22" fill="#2f3b45" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={'r' + i} d={`M${70 + i * 22},${130 + (i % 3) * 6} l2,${14 + (i % 4) * 5}`} stroke="#8a5a3a" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      ))}
    </svg>
  );
});

const ColdCoral = memo(function ColdCoral() {
  const r = rng('coldcoral');
  const br: JSX.Element[] = [];
  const grow = (x: number, y: number, a: number, l: number, d: number) => {
    if (!d) return;
    const ex = x + Math.cos(a) * l;
    const ey = y + Math.sin(a) * l;
    br.push(<line key={br.length} x1={x} y1={y} x2={ex} y2={ey} stroke={d > 2 ? '#e8d8c4' : '#f3a37a'} strokeWidth={d * 1.6} strokeLinecap="round" />);
    grow(ex, ey, a - 0.5 - r() * 0.2, l * 0.72, d - 1);
    grow(ex, ey, a + 0.5 + r() * 0.2, l * 0.72, d - 1);
  };
  [60, 140, 220, 290].forEach((x, i) => grow(x, 180, -Math.PI / 2 + (i - 1.5) * 0.1, 34 + (i % 2) * 8, 5));
  return (
    <svg viewBox="0 0 340 200" className="setpiece" aria-hidden="true">
      <path d="M0,200 L0,176 Q80,160 170,170 T340,172 L340,200Z" fill="#0f2238" />
      {br}
    </svg>
  );
});

const Seamount = memo(function Seamount() {
  return (
    <svg viewBox="0 0 800 300" className="setpiece seamount" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0,300 L120,240 L240,160 L320,70 L360,60 L400,74 L480,150 L600,220 L800,300Z" fill="#081a30" opacity="0.85" />
      <path d="M320,70 L360,60 L400,74" stroke="#ff8a4c" strokeWidth="3" opacity="0.5" />
      <g className="smoke">
        <circle cx="360" cy="40" r="16" fill="#0d2238" opacity="0.6" />
        <circle cx="370" cy="16" r="22" fill="#0d2238" opacity="0.45" />
      </g>
    </svg>
  );
});

const Nodules = memo(function Nodules() {
  const r = rng('nodules');
  return (
    <svg viewBox="0 0 500 120" className="setpiece" aria-hidden="true">
      <path d="M0,120 L0,70 Q125,56 250,64 T500,66 L500,120Z" fill="#0a0f19" />
      {Array.from({ length: 40 }, (_, i) => (
        <ellipse key={i} cx={10 + r() * 480} cy={70 + r() * 30} rx={4 + r() * 6} ry={3 + r() * 3} fill="#1c1f26" stroke="#2c313b" />
      ))}
    </svg>
  );
});

const DeepFloor = memo(function DeepFloor() {
  return (
    <svg viewBox="0 0 1000 260" preserveAspectRatio="none" className="setpiece floor" aria-hidden="true">
      <defs>
        <linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a2a2e" />
          <stop offset="1" stopColor="#0b0b0e" />
        </linearGradient>
      </defs>
      <path d="M0,0 C200,40 360,20 500,34 C640,48 820,18 1000,30 L1000,260 L0,260Z" fill="url(#floorG)" />
      <path d="M0,0 C200,40 360,20 500,34 C640,48 820,18 1000,30" stroke="#6b6458" strokeWidth="3" fill="none" opacity="0.6" />
    </svg>
  );
});

export function computeFeatures(vw: number, vh: number): FeatureItem[] {
  const items: FeatureItem[] = [];
  for (const w of WALLS) items.push(...wallChunks(w, vw, vh));
  const piece = (key: string, depth: number, width: number, aspect: number, side: 'left' | 'right' | 'center', el: () => JSX.Element) => {
    const wpx = Math.min(vw * width, 900);
    const hpx = wpx / aspect;
    items.push({
      key,
      top: depthToDocY(depth, vh) - hpx * 0.85,
      height: hpx,
      render: () => (
        <div className={`setpiece-wrap ${side}`} style={{ width: wpx, height: hpx }}>
          {el()}
        </div>
      ),
    });
  };
  piece('coldcoral', 880, 0.42, 340 / 200, 'right', () => <ColdCoral />);
  piece('seamount', 1750, 0.9, 800 / 300, 'center', () => <Seamount />);
  piece('vents', 2420, 0.55, 360 / 300, 'left', () => <Vents />);
  piece('whalefall', 3200, 0.6, 420 / 160, 'right', () => <WhaleFall />);
  piece('titanic', 3830, 0.55, 420 / 200, 'left', () => <Titanic />);
  piece('nodules', 5350, 0.55, 500 / 120, 'right', () => <Nodules />);
  const floorTop = depthToDocY(MAX_DEPTH, vh);
  items.push({
    key: 'floor',
    top: floorTop,
    height: vh * 0.6,
    render: () => (
      <div className="setpiece-wrap floor-wrap" style={{ height: vh * 0.6 }}>
        <DeepFloor />
      </div>
    ),
  });
  return items;
}
