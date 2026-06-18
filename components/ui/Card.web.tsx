import React, { CSSProperties } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { View, ViewStyle } from 'react-native';
import { TouchableOpacity } from 'react-native';
import { Colors } from '../../constants/Colors';

// ─── Shared noise texture ──────────────────────────────────────────────────
const NOISE =
  "data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

// Variant → glass config
const VARIANT_CONFIG = {
  default: {
    bg: 'rgba(255, 254, 248, 0.28)',
    border: 'rgba(239,221,141,0.48)',
    sheenStart: 'rgba(255,255,255,0.38)',
    sheenEnd: 'rgba(239,221,141,0.10)',
    boxShadow: '0 2px 20px rgba(33,1,36,0.10), 0 1px 0 rgba(255,255,255,0.45) inset',
  },
  elevated: {
    bg: 'rgba(255, 254, 248, 0.32)',
    border: 'rgba(239,221,141,0.55)',
    sheenStart: 'rgba(255,255,255,0.45)',
    sheenEnd: 'rgba(239,221,141,0.15)',
    boxShadow: '0 6px 32px rgba(33,1,36,0.15), 0 1px 0 rgba(255,255,255,0.55) inset',
  },
  dark: {
    bg: 'rgba(57, 79, 73, 0.55)',
    border: 'rgba(101,116,58,0.45)',
    sheenStart: 'rgba(255,255,255,0.12)',
    sheenEnd: 'rgba(101,116,58,0.08)',
    boxShadow: '0 4px 24px rgba(33,1,36,0.25), 0 1px 0 rgba(255,255,255,0.15) inset',
  },
} as const;

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'dark' | 'gold' | 'elevated';
  onPress?: () => void;
  style?: ViewStyle;
  padding?: number;
}

function GlassShell({
  variant,
  borderRadius = 16,
  style,
  children,
}: {
  variant: keyof typeof VARIANT_CONFIG;
  borderRadius?: number;
  style?: ViewStyle;
  children: React.ReactNode;
}) {
  const cfg = VARIANT_CONFIG[variant];

  const outer: CSSProperties = {
    position: 'relative',
    borderRadius,
    overflow: 'hidden',
    backdropFilter: 'blur(14px) saturate(190%)',
    WebkitBackdropFilter: 'blur(14px) saturate(190%)',
    background: cfg.bg,
    boxShadow: cfg.boxShadow,
    display: 'flex',
    flexDirection: 'column',
    ...(style as CSSProperties),
  };

  return (
    <div style={outer}>
      {/* Noise */}
      <div
        style={{
          position: 'absolute', inset: 0,
          backgroundImage: `url("${NOISE}")`,
          mixBlendMode: 'overlay',
          opacity: 0.1,
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />
      {/* Sheen */}
      <div
        style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(135deg, ${cfg.sheenStart} 0%, rgba(255,255,255,0.04) 42%, transparent 55%, ${cfg.sheenEnd} 100%)`,
          mixBlendMode: 'overlay',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />
      {/* Content */}
      <div style={{ position: 'relative', zIndex: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
        {children}
      </div>
      {/* Border */}
      <div
        style={{
          position: 'absolute', inset: 0,
          borderRadius,
          border: `1px solid ${cfg.border}`,
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.65), inset 0 -1px 0 rgba(33,1,36,0.04)',
          pointerEvents: 'none',
          zIndex: 20,
        }}
      />
    </div>
  );
}

export function Card({ children, variant = 'default', onPress, style, padding = 16 }: CardProps) {
  const inner = <div style={{ padding }}>{children}</div>;

  // Gold keeps the LinearGradient treatment (just add glass frame on top)
  if (variant === 'gold') {
    const goldOuter: CSSProperties = {
      position: 'relative',
      borderRadius: 16,
      overflow: 'hidden',
      boxShadow: '0 4px 24px rgba(33,1,36,0.2)',
      ...(style as CSSProperties),
    };
    return (
      <div style={goldOuter} onClick={onPress} role={onPress ? 'button' : undefined} tabIndex={onPress ? 0 : undefined}>
        {/* We still use LinearGradient rendered via RN Web as a child */}
        <View style={{ borderRadius: 16, overflow: 'hidden' }}>
          <LinearGradient
            colors={[Colors.lightGold, '#E8D080', Colors.lightGold]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={{ padding }}>{children}</View>
          </LinearGradient>
        </View>
        {/* Gold border overlay */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 16,
          border: '1px solid rgba(239,221,141,0.7)',
          boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.7)',
          pointerEvents: 'none', zIndex: 20,
        }} />
      </div>
    );
  }

  const glassContent = (
    <GlassShell variant={variant as keyof typeof VARIANT_CONFIG} style={style}>
      {inner}
    </GlassShell>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
        {glassContent}
      </TouchableOpacity>
    );
  }
  return glassContent;
}
