import React from 'react';
import { View, ViewStyle, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../constants/Colors';

interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'dark' | 'gold' | 'elevated';
  onPress?: () => void;
  style?: ViewStyle;
  padding?: number;
}

export function Card({ children, variant = 'default', onPress, style, padding = 16 }: CardProps) {
  const cardStyles = StyleSheet.create({
    default: {
      backgroundColor: '#FFFEF5',
      borderRadius: 16,
      borderWidth: 1,
      borderColor: Colors.lightGold,
      shadowColor: Colors.midnightViolet,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 8,
      elevation: 4,
    },
    dark: {
      backgroundColor: Colors.darkSlateGreen,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: Colors.fern,
      shadowColor: Colors.midnightViolet,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 4,
    },
    gold: {
      borderRadius: 16,
      overflow: 'hidden',
      shadowColor: Colors.midnightViolet,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 4,
    },
    elevated: {
      backgroundColor: '#FFFEF5',
      borderRadius: 20,
      borderWidth: 1.5,
      borderColor: Colors.lightGold,
      shadowColor: Colors.midnightViolet,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.18,
      shadowRadius: 16,
      elevation: 8,
    },
  });

  const inner = (
    <View style={{ padding }}>
      {children}
    </View>
  );

  const content =
    variant === 'gold' ? (
      <View style={[cardStyles.gold, style]}>
        <LinearGradient
          colors={[Colors.lightGold, '#E8D080', Colors.lightGold]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {inner}
        </LinearGradient>
      </View>
    ) : (
      <View style={[cardStyles[variant], style]}>
        {inner}
      </View>
    );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}
