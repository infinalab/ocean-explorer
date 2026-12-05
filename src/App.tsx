import { lazy, Suspense, useEffect } from 'react';
import { World } from './scene/World';
import { ParticleCanvas } from './scene/ParticleCanvas';
import { startCamera, installUserInterruptions } from './scene/camera';
import { Submarine } from './ui/Submarine';
import { Flashlight } from './ui/Flashlight';
import { Instruments, DepthGauge, ControlDock, TopBar, ZoneWatcher, Toasts, CameraFlash } from './ui/Hud';
import { CreaturePanel } from './ui/CreaturePanel';
import { useStore } from './lib/store';
import { settingsStore } from './lib/storage';
import { uiStore } from './lib/ui';
import { GuidedRunner } from './guided/GuidedRunner';
import { depthToScroll } from './lib/depthMap';
import { cameraStore } from './scene/camera';

const Sheets = lazy(() => import('./ui/Sheets'));

export function App() {
  const reduced = useStore(settingsStore, (s) => s.reducedMotion);
  const lang = useStore(settingsStore, (s) => s.lang);
  const sheet = useStore(uiStore, (s) => s.sheet.kind);
  const selected = useStore(uiStore, (s) => s.selected);

  useEffect(() => {
    startCamera();
    installUserInterruptions();
    // Small hook used by end-to-end tests and handy for debugging.
    (window as unknown as { __oe: unknown }).__oe = {
      jump: (d: number) => window.scrollTo(0, depthToScroll(d, cameraStore.get().vh)),
      depth: () => cameraStore.get().depth,
    };
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reduced);
  }, [reduced]);
  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.documentElement.dataset.lang = lang;
  }, [lang]);
  // Lock page scroll under modal sheets.
  useEffect(() => {
    document.documentElement.classList.toggle('modal-open', sheet !== 'none' || !!selected);
  }, [sheet, selected]);

  return (
    <>
      <div className="backdrop" aria-hidden="true">
        <div className="water" />
        <div className="rays">
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} className={`ray r${i}`} />
          ))}
        </div>
      </div>
      <ParticleCanvas />
      <main className="ocean" aria-label="Ocean">
        <World />
      </main>
      <Flashlight />
      <Submarine />
      <DepthGauge />
      <Instruments />
      <ControlDock />
      <TopBar />
      <ZoneWatcher />
      <GuidedRunner />
      <Toasts />
      <CameraFlash />
      <CreaturePanel />
      {sheet !== 'none' && (
        <Suspense fallback={null}>
          <Sheets />
        </Suspense>
      )}
    </>
  );
}
