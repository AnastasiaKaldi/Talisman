import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../../constants/Colors';
import { FontFamilies, FontSizes } from '../../constants/Fonts';

interface BadgeProps {
  label: string;
  variant?: 'gold' | 'green' | 'violet' | 'slate';
  style?: ViewStyle;
}

export function Badge({ label, variant = 'gold', style }: BadgeProps) {
  const variantColors = {
    gold: { bg: Colors.lightGold, text: Colors.midnightViolet },
    green: { bg: Colors.fern, text: Colors.limeCream },
    violet: { bg: Colors.midnightViolet, text: Colors.lightGold },
    slate: { bg: Colors.darkSlateGreen, text: Colors.limeCream },
  }[variant];

  return (
    <View style={[styles.base, { backgroundColor: variantColors.bg }, style]}>
      <Text style={[styles.text, { color: variantColors.text }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  text: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.xs,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
});
