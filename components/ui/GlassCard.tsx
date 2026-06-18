import React from 'react';
import { View, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../../constants/Colors';

export interface GlassCardProps {
  children: React.ReactNode;
  onPress?: () => void;
  activeOpacity?: number;
  borderRadius?: number;
  style?: ViewStyle;
  tint?: string;
}

export default function GlassCard({
  children,
  onPress,
  activeOpacity = 0.72,
  borderRadius = 14,
  style,
  tint,
}: GlassCardProps) {
  const base: ViewStyle[] = [styles.card, { borderRadius }, tint ? { backgroundColor: tint } : null, style as ViewStyle].filter(Boolean) as ViewStyle[];

  if (onPress) {
    return (
      <TouchableOpacity style={base} onPress={onPress} activeOpacity={activeOpacity}>
        {children}
      </TouchableOpacity>
    );
  }
  return <View style={base}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFEF8',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(239,221,141,0.45)',
    shadowColor: Colors.midnightViolet,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
});
