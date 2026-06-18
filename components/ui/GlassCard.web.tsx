import React, { CSSProperties, KeyboardEvent } from 'react';
import type { GlassCardProps } from './GlassCard';

// ─── Inline SVG noise texture ──────────────────────────────────────────────
const NOISE =
  "data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

// RN-only shadow/elevation props that don't map to CSS
const RN_ONLY = new Set([
  'shadowColor', 'shadowOffset', 'shadowOpacity', 'shadowRadius', 'elevation',
]);

function toWebStyle(s: Record<string, unknown> | undefined): { layout: CSSProperties; flexDirection: CSSProperties['flexDirection'] } {
  if (!s) return { layout: {}, flexDirection: 'column' };
  const layout: Record<string, unknown> = {};
  let flexDirection: CSSProperties['flexDirection'] = 'column';

  for (const [k, v] of Object.entries(s)) {
    if (RN_ONLY.has(k)) continue;
    if (k === 'backgroundColor') continue;   // glass handles bg
    if (k === 'borderWidth') continue;        // glass handles border
    if (k === 'borderColor') continue;
    if (k === 'flexDirection') { flexDirection = v as CSSProperties['flexDirection']; continue; }
    layout[k] = v;
  }
  return { layout: layout as CSSProperties, flexDirection };
}

export default function GlassCard({
  children,
  onPress,
  borderRadius = 14,
  style,
  tint,
}: GlassCardProps) {
  const { layout, flexDirection } = toWebStyle(style as Record<string, unknown>);

  const bg = tint ?? 'rgba(255, 254, 248, 0.28)';
  const isDark = !!tint;

  const outer: CSSProperties = {
    position: 'relative',
    borderRadius,
    overflow: 'hidden',
    backdropFilter: 'blur(14px) saturate(190%)',
    WebkitBackdropFilter: 'blur(14px) saturate(190%)',
    background: bg,
    boxShadow: isDark
      ? '0 4px 24px rgba(33,1,36,0.22), 0 1px 0 rgba(255,255,255,0.18) inset'
      : '0 2px 20px rgba(33,1,36,0.10), 0 1px 0 rgba(255,255,255,0.45) inset',
    cursor: onPress ? 'pointer' : 'default',
    userSelect: 'none',
    display: 'flex',
    ...layout,
  };

  const contentWrap: CSSProperties = {
    position: 'relative',
    zIndex: 3,
    flex: 1,
    display: 'flex',
    flexDirection,
    // ensure content isn't clipped by noise/sheen layers
    minWidth: 0,
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (onPress && (e.key === 'Enter' || e.key === ' ')) onPress();
  };

  return (
    <div
      style={outer}
      onClick={onPress}
      role={onPress ? 'button' : undefined}
      tabIndex={onPress ? 0 : undefined}
      onKeyDown={onPress ? handleKeyDown : undefined}
    >
      {/* ── Noise texture (roughness) ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("${NOISE}")`,
          mixBlendMode: 'overlay',
          opacity: 0.11,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* ── Diagonal metallic sheen ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: isDark
            ? 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.03) 42%, transparent 55%, rgba(101,116,58,0.12) 100%)'
            : 'linear-gradient(135deg, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0.06) 42%, transparent 55%, rgba(239,221,141,0.10) 100%)',
          mixBlendMode: 'overlay',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* ── Content ── */}
      <div style={contentWrap}>{children}</div>

      {/* ── Gradient border (top edge highlight + rim) ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius,
          border: isDark
            ? '1px solid rgba(101,116,58,0.45)'
            : '1px solid rgba(239,221,141,0.48)',
          boxShadow: isDark
            ? 'inset 0 1px 0 rgba(255,255,255,0.2), inset 0 -1px 0 rgba(0,0,0,0.1)'
            : 'inset 0 1px 0 rgba(255,255,255,0.65), inset 0 -1px 0 rgba(33,1,36,0.04)',
          pointerEvents: 'none',
          zIndex: 20,
        }}
      />
    </div>
  );
}
