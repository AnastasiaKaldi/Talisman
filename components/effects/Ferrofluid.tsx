// Native fallback — OGL/WebGL is web-only; renders nothing on iOS/Android.
import React from 'react';

export interface FerrofluidProps {
  colors?: string[];
  speed?: number;
  scale?: number;
  turbulence?: number;
  fluidity?: number;
  rimWidth?: number;
  sharpness?: number;
  shimmer?: number;
  glow?: number;
  flowDirection?: 'up' | 'down' | 'left' | 'right';
  opacity?: number;
  mouseInteraction?: boolean;
  mouseStrength?: number;
  mouseRadius?: number;
  mouseDampening?: number;
  mixBlendMode?: string;
  paused?: boolean;
  dpr?: number;
}

export default function Ferrofluid(_props: FerrofluidProps): null {
  return null;
}
