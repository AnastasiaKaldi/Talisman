import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { FontFamilies, FontSizes } from '../../constants/Fonts';

export interface ChromaItem {
  image: string | number;
  title: string;
  subtitle: string;
  handle?: string;
  borderColor?: string;
  gradient?: string;
  route?: string;
}

interface ChromaGridProps {
  items: ChromaItem[];
  radius?: number;
  columns?: number;
  rows?: number;
  damping?: number;
  fadeOut?: number;
  ease?: string;
  className?: string;
}

export default function ChromaGrid({ items }: ChromaGridProps) {
  return (
    <View style={styles.grid}>
      {items.map((item, i) => (
        <TouchableOpacity
          key={i}
          style={[styles.cell, { borderColor: item.borderColor ?? 'rgba(239,221,141,0.2)' }]}
          onPress={() => item.route && router.push(item.route as any)}
          activeOpacity={0.88}
        >
          {/* Full-bleed image */}
          <ImageBackground
            source={typeof item.image === 'string' ? { uri: item.image } : (item.image as any)}
            style={StyleSheet.absoluteFillObject}
            resizeMode="cover"
          />
          {/* Frosted glass footer at bottom */}
          <View style={styles.footer}>
            {item.handle && <Text style={styles.handle}>{item.handle}</Text>}
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.role}>{item.subtitle}</Text>
          </View>
          {/* Border overlay */}
          <View
            pointerEvents="none"
            style={[StyleSheet.absoluteFillObject, styles.border]}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { gap: 20, marginBottom: 12 },
  cell: {
    aspectRatio: 3 / 4,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 18,
    elevation: 12,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 14,
    paddingBottom: 16,
    backgroundColor: 'rgba(33,1,36,0.52)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(239,221,141,0.12)',
  },
  handle: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 9,
    color: 'rgba(244,253,175,0.62)',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  title: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.lg,
    color: Colors.lightGold,
    letterSpacing: 0.8,
    marginBottom: 3,
  },
  role: {
    fontFamily: FontFamilies.subtitleItalic,
    fontSize: FontSizes.xs,
    color: 'rgba(244,253,175,0.62)',
    lineHeight: 18,
  },
  border: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'transparent',
  },
});
