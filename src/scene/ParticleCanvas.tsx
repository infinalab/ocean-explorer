import { useEffect, useRef } from 'react';
import { cameraStore } from './camera';
import { settingsStore } from '../lib/storage';

/**
 * One full-screen canvas for all ambient particles: bubbles, plankton motes,
 * marine snow, bioluminescent sparks and distant fish schools. Particles live
 * in screen space with per-particle parallax so they move with the descent.
 */
interface P {
  x: number;
  y: number;
  z: number; // parallax 0.2..1
  r: number;
  vx: number;
  vy: number;
  kind: 'bubble' | 'mote' | 'snow' | 'spark' | 'fish';
  phase: number;
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);

export function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    let W = 0;
    let H = 0;
    let dpr = 1;
    const parts: P[] = [];
    let lastScroll = window.scrollY;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const area = (W * H) / (1200 * 800);
      parts.length = 0;
      const add = (kind: P['kind'], n: number) => {
        for (let i = 0; i < Math.round(n * Math.max(0.5, area)); i++) parts.push(spawn(kind, true));
      };
      add('bubble', 26);
      add('mote', 60);
      add('snow', 70);
      add('spark', 40);
      add('fish', 3);
    };

    const spawn = (kind: P['kind'], anywhere: boolean): P => {
      const z = rand(0.25, 1);
      const p: P = { kind, z, x: rand(0, W), y: anywhere ? rand(0, H) : H + 10, r: 1, vx: 0, vy: 0, phase: rand(0, Math.PI * 2) };
      switch (kind) {
        case 'bubble':
          p.r = rand(1.5, 5) * z;
          p.vy = -rand(18, 45) * z;
          break;
        case 'mote':
          p.r = rand(0.6, 1.6) * z;
          p.vx = rand(-4, 4);
          p.vy = rand(-3, 3);
          break;
        case 'snow':
          p.r = rand(0.8, 2.4) * z;
          p.vy = rand(4, 12) * z;
          p.vx = rand(-2, 2);
          if (!anywhere) p.y = -10;
          break;
        case 'spark':
          p.r = rand(1.2, 3) * z;
          p.vx = rand(-3, 3);
          p.vy = rand(-3, 3);
          break;
        case 'fish':
          p.z = rand(0.25, 0.5);
          p.r = rand(16, 30);
          p.vx = rand(14, 26) * (Math.random() < 0.5 ? -1 : 1);
          p.x = p.vx > 0 ? -200 : W + 200;
          p.y = rand(H * 0.15, H * 0.85);
          break;
      }
      return p;
    };

    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    let last = performance.now();
    let visible = true;
    const onVis = () => {
      visible = document.visibilityState === 'visible';
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };
    document.addEventListener('visibilitychange', onVis);

    const weights = (depth: number) => ({
      bubble: Math.max(0, 1 - depth / 160),
      mote: depth < 1200 ? 1 - depth / 2400 : 0.5,
      snow: Math.min(1, Math.max(0, (depth - 150) / 500)),
      spark: Math.min(1, Math.max(0, (depth - 300) / 700)),
      fish: depth < 500 ? 1 - depth / 500 : 0,
    });

    function drawFishSchool(p: P, alpha: number) {
      const dir = p.vx > 0 ? 1 : -1;
      ctx!.fillStyle = `rgba(4,30,60,${0.22 * alpha})`;
      for (let i = 0; i < 9; i++) {
        const fx = p.x - dir * (i % 3) * p.r * 1.3 - dir * Math.floor(i / 3) * p.r * 0.7;
        const fy = p.y + (Math.floor(i / 3) - 1) * p.r * 0.9 + Math.sin(p.phase + i) * 3;
        const s = p.r * 0.5;
        ctx!.beginPath();
        ctx!.ellipse(fx, fy, s, s * 0.38, 0, 0, Math.PI * 2);
        ctx!.moveTo(fx - dir * s * 0.9, fy);
        ctx!.lineTo(fx - dir * s * 1.5, fy - s * 0.35);
        ctx!.lineTo(fx - dir * s * 1.5, fy + s * 0.35);
        ctx!.fill();
      }
    }

    function loop(now: number) {
      if (!visible) return;
      const reduced = settingsStore.get().reducedMotion;
      const dt = Math.min(0.05, (now - last) / 1000) * (reduced ? 0.15 : 1);
      last = now;
      const { depth, scrollY } = cameraStore.get();
      const dScroll = scrollY - lastScroll;
      lastScroll = scrollY;
      const w = weights(depth);
      ctx!.clearRect(0, 0, W, H);
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.phase += dt;
        p.x += (p.vx + (p.kind === 'bubble' ? Math.sin(p.phase * 2) * 8 : 0)) * dt;
        p.y += p.vy * dt - dScroll * p.z * (p.kind === 'fish' ? 0.3 : 1);
        if (p.kind === 'fish') {
          if ((p.vx > 0 && p.x > W + 260) || (p.vx < 0 && p.x < -260) || p.y < -200 || p.y > H + 200) parts[i] = spawn('fish', false);
        } else {
          if (p.y < -12) p.y += H + 24;
          if (p.y > H + 12) p.y -= H + 24;
          if (p.x < -12) p.x += W + 24;
          if (p.x > W + 12) p.x -= W + 24;
        }
        const a = w[p.kind];
        if (a <= 0.01) continue;
        switch (p.kind) {
          case 'bubble':
            ctx!.strokeStyle = `rgba(230,250,255,${0.55 * a})`;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx!.stroke();
            ctx!.fillStyle = `rgba(255,255,255,${0.5 * a})`;
            ctx!.fillRect(p.x - p.r * 0.4, p.y - p.r * 0.5, Math.max(0.8, p.r * 0.35), Math.max(0.8, p.r * 0.35));
            break;
          case 'mote':
            ctx!.fillStyle = `rgba(200,240,230,${0.35 * a * p.z})`;
            ctx!.fillRect(p.x, p.y, p.r, p.r);
            break;
          case 'snow':
            ctx!.fillStyle = `rgba(235,240,245,${0.55 * a * p.z})`;
            ctx!.beginPath();
            ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx!.fill();
            break;
          case 'spark': {
            const tw = Math.max(0, Math.sin(p.phase * 1.3 + i));
            if (tw < 0.55) break;
            const g = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
            const hue = i % 3 === 0 ? '120,255,220' : i % 3 === 1 ? '110,200,255' : '170,140,255';
            g.addColorStop(0, `rgba(${hue},${0.9 * a * tw})`);
            g.addColorStop(1, `rgba(${hue},0)`);
            ctx!.fillStyle = g;
            ctx!.beginPath();
            ctx!.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
            ctx!.fill();
            break;
          }
          case 'fish':
            drawFishSchool(p, a);
            break;
        }
      }
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
