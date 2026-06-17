import React from 'react';
import { Text, TextStyle, StyleSheet } from 'react-native';
import { Colors } from '../../constants/Colors';
import { FontFamilies, FontSizes } from '../../constants/Fonts';

interface ThemedTextProps {
  children: React.ReactNode;
  variant?: 'title' | 'subtitle' | 'body' | 'caption' | 'label';
  size?: keyof typeof FontSizes;
  color?: string;
  align?: 'left' | 'center' | 'right';
  italic?: boolean;
  bold?: boolean;
  style?: TextStyle | TextStyle[];
}

export function ThemedText({
  children,
  variant = 'body',
  size,
  color,
  align,
  italic,
  bold,
  style,
}: ThemedTextProps) {
  const variantStyle: TextStyle = {
    title: {
      fontFamily: FontFamilies.title,
      fontSize: FontSizes['2xl'],
      color: Colors.midnightViolet,
      letterSpacing: 1.5,
    },
    subtitle: {
      fontFamily: FontFamilies.subtitle,
      fontSize: FontSizes.lg,
      color: Colors.midnightViolet,
    },
    body: {
      fontFamily: bold ? FontFamilies.bodyBold : italic ? FontFamilies.bodyItalic : FontFamilies.body,
      fontSize: FontSizes.base,
      color: Colors.text,
    },
    caption: {
      fontFamily: FontFamilies.body,
      fontSize: FontSizes.sm,
      color: Colors.textMuted,
    },
    label: {
      fontFamily: FontFamilies.bodySemiBold,
      fontSize: FontSizes.sm,
      color: Colors.midnightViolet,
      letterSpacing: 0.5,
    },
  }[variant];

  return (
    <Text
      style={[
        variantStyle,
        size ? { fontSize: FontSizes[size] } : null,
        color ? { color } : null,
        align ? { textAlign: align } : null,
        style,
      ]}
    >
      {children}
    </Text>
  );
}
