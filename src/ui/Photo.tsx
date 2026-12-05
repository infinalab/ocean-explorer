import { photoFor, photoSrc, type PhotoCredit } from '../data/photos';
import { CREATURE_BY_ID } from '../data/creatures';
import { CreatureArt } from '../creatures/art';

/** Real photo of a creature, or its illustration when no photo is available. */
export function CreaturePhoto({ id, className, fallbackArt = true }: { id: string; className?: string; fallbackArt?: boolean }) {
  const p = photoFor(id);
  const c = CREATURE_BY_ID[id];
  if (!p) return fallbackArt && c ? <CreatureArt spec={c.art} /> : null;
  return <img className={`creature-photo ${className ?? ''}`} src={photoSrc(p)} alt={c ? `${c.name.en} / ${c.name.zh}` : ''} loading="lazy" decoding="async" draggable={false} />;
}

/** One-line credit, e.g. "Photo: Jane Doe · CC BY-SA 4.0" linking to the source page. */
export function PhotoCreditLine({ p, className }: { p: PhotoCredit; className?: string }) {
  return (
    <a className={`photo-credit ${className ?? ''}`} href={p.source} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
      📷 {p.author} · {p.license}
    </a>
  );
}
