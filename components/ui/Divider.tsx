import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors } from '../../constants/Colors';
import { FontFamilies } from '../../constants/Fonts';

interface DividerProps {
  label?: string;
  color?: string;
  style?: ViewStyle;
}

export function Divider({ label, color = Colors.lightGold, style }: DividerProps) {
  if (label) {
    return (
      <View style={[styles.row, style]}>
        <View style={[styles.line, { backgroundColor: color }]} />
        <Text style={styles.label}>{label}</Text>
        <View style={[styles.line, { backgroundColor: color }]} />
      </View>
    );
  }
  return <View style={[styles.fullLine, { backgroundColor: color }, style]} />;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  line: {
    flex: 1,
    height: 1,
    opacity: 0.4,
  },
  fullLine: {
    height: 1,
    opacity: 0.3,
    marginVertical: 12,
  },
  label: {
    fontFamily: FontFamilies.subtitleItalic,
    fontSize: 13,
    color: Colors.textMuted,
    marginHorizontal: 12,
  },
});
