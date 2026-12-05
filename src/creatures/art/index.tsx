import { memo, useId } from 'react';
import type { ArtSpec } from '../../data/schema';
import { renderFish } from './fish';
import { renderEel, renderRay, renderShark } from './sharks';
import { renderCetacean, renderPinniped, renderTurtle } from './mammals';
import { renderOctopus, renderSquid } from './cephalopods';
import { renderComb, renderJelly, renderSiphonophore } from './jellies';
import { renderCrab, renderShrimp } from './arthropods';
import { renderAngler, renderOther, renderSeahorse, renderShell } from './misc';
import type { ArtState, Ctx, Rendered } from './util';

export type { ArtState } from './util';

export function renderArt(spec: ArtSpec, ctx: Ctx): Rendered {
  switch (spec.plan) {
    case 'fish':
      return renderFish(spec, ctx);
    case 'shark':
      return renderShark(spec, ctx);
    case 'ray':
      return renderRay(spec, ctx);
    case 'eel':
      return renderEel(spec, ctx);
    case 'cetacean':
      return renderCetacean(spec, ctx);
    case 'pinniped':
      return renderPinniped(spec, ctx);
    case 'turtle':
      return renderTurtle(spec, ctx);
    case 'squid':
      return renderSquid(spec, ctx);
    case 'octopus':
      return renderOctopus(spec, ctx);
    case 'jelly':
      return renderJelly(spec, ctx);
    case 'comb':
      return renderComb(spec, ctx);
    case 'siphonophore':
      return renderSiphonophore(spec, ctx);
    case 'crab':
      return renderCrab(spec, ctx);
    case 'shrimp':
      return renderShrimp(spec, ctx);
    case 'seahorse':
      return renderSeahorse(spec, ctx);
    case 'angler':
      return renderAngler(spec, ctx);
    case 'shell':
      return renderShell(spec, ctx);
    case 'other':
      return renderOther(spec, ctx);
  }
}

/** Aspect ratio (w/h) of a creature's artwork, without rendering React. */
export function artAspect(spec: ArtSpec): number {
  const r = renderArt(spec, { id: 'aspect', st: {} });
  return r.w / r.h;
}

export interface CreatureArtProps {
  spec: ArtSpec;
  state?: ArtState;
  /** Render as a flat silhouette (undiscovered / sonar). */
  silhouette?: boolean;
  className?: string;
  title?: string;
  /** Width in px; height follows aspect. If omitted, fills container width. */
  width?: number;
  height?: number;
}

/** Renders one creature illustration as an <svg>. Faces left by default. */
export const CreatureArt = memo(function CreatureArt({ spec, state, silhouette, className, title, width, height }: CreatureArtProps) {
  const rid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const r = renderArt(spec, { id: 'c' + rid, st: state ?? {} });
  const pad = 6;
  return (
    <svg
      className={`creature-art ${silhouette ? 'sil' : ''} ${spec.glow ? 'glows' : ''} ${className ?? ''}`}
      viewBox={`${-pad} ${-pad} ${r.w + pad * 2} ${r.h + pad * 2}`}
      width={width}
      height={height}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      overflow="visible"
    >
      {r.body}
    </svg>
  );
});
