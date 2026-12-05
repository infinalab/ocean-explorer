import { useEffect, useRef, type ReactNode } from 'react';
import { Icon } from './Icon';
import { T } from '../lib/i18n';
import type { Bi } from '../data/schema';

/** Full-screen sheet with title bar; Esc / close button to dismiss. */
export function Modal({ title, onClose, children, wide, onBack, className, testid }: { title: Bi; onClose: () => void; children: ReactNode; wide?: boolean; onBack?: () => void; className?: string; testid?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    ref.current?.querySelector<HTMLElement>('.modal-close')?.focus({ preventScroll: true });
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div ref={ref} className={`modal ${wide ? 'wide' : ''} ${className ?? ''}`} role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()} data-testid={testid}>
        <header className="modal-head">
          {onBack && (
            <button type="button" className="round-btn" onClick={onBack} aria-label="Back">
              <Icon name="back" />
            </button>
          )}
          <h2>
            <T v={title} inline />
          </h2>
          <button type="button" className="round-btn modal-close" onClick={onClose} aria-label="Close" data-testid="modal-close">
            <Icon name="close" />
          </button>
        </header>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}
