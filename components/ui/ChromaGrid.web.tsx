import { useEffect, useState } from 'react';
import { Asset } from 'expo-asset';
import { gsap } from 'gsap';
import { router } from 'expo-router';
import type { ChromaItem } from './ChromaGrid';
import './ChromaGrid.css';

export type { ChromaItem };

interface ChromaGridProps {
  items: ChromaItem[];
  className?: string;
  radius?: number;
  columns?: number;
  rows?: number;
  damping?: number;
  fadeOut?: number;
  ease?: string;
}

export default function ChromaGrid({
  items,
  className = '',
  radius = 200,
  columns = 2,
  damping = 0.1,
  fadeOut = 0.45,
  ease = 'power2.out',
}: ChromaGridProps) {
  // Resolve require() asset sources to web URLs via expo-asset
  const [imageUris, setImageUris] = useState<string[]>(() => items.map(() => ''));

  useEffect(() => {
    const sources = items.map((item) => item.image);
    const assetSources = sources.filter((s) => typeof s !== 'string') as number[];

    if (assetSources.length === 0) {
      setImageUris(sources as string[]);
      return;
    }
    Asset.loadAsync(assetSources).then((loaded) => {
      let idx = 0;
      setImageUris(
        sources.map((s) => (typeof s === 'string' ? s : loaded[idx++]?.uri ?? ''))
      );
    });
  }, []);

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    // Smooth GSAP interpolation of CSS vars
    gsap.to(card, {
      '--mouse-x': `${x}px`,
      '--mouse-y': `${y}px`,
      duration: damping,
      ease,
      overwrite: true,
    });
  };

  const handleCardLeave = (e: React.MouseEvent<HTMLElement>) => {
    // Animate cursor off-screen so colour circle disappears smoothly
    gsap.to(e.currentTarget, {
      '--mouse-x': '-9999px',
      '--mouse-y': '-9999px',
      duration: fadeOut,
      ease,
      overwrite: true,
    });
  };

  return (
    <div
      className={`chroma-grid ${className}`}
      style={{ '--cols': columns, '--spot-r': `${radius}px` } as React.CSSProperties}
    >
      {items.map((c, i) => (
        <article
          key={i}
          className="chroma-card"
          onMouseMove={handleCardMove}
          onMouseLeave={handleCardLeave}
          onClick={() => c.route && router.push(c.route as any)}
          style={{
            '--card-border': c.borderColor ?? 'rgba(239,221,141,0.55)',
            '--card-image': imageUris[i] ? `url(${imageUris[i]})` : 'none',
            '--spot-r': `${radius}px`,
          } as React.CSSProperties}
        >
          {/* Image layers handled entirely by CSS (grayscale base + colour mask) */}
          <div className="chroma-img-wrapper" />

          <footer className="chroma-info">
            <h3 className="name">{c.title}</h3>
            {c.handle && <span className="handle">{c.handle}</span>}
            <p className="role">{c.subtitle}</p>
          </footer>
        </article>
      ))}
    </div>
  );
}
