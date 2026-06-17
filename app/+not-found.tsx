import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/Colors';
import { FontFamilies, FontSizes } from '../constants/Fonts';

export default function NotFoundScreen() {
  return (
    <LinearGradient colors={['#F4FDAF', '#EEF8A0']} style={styles.container}>
      <Text style={styles.rune}>✦</Text>
      <Text style={styles.title}>Lost in the Dungeon</Text>
      <Text style={styles.subtitle}>This page doesn't exist in any known realm.</Text>
      <Link href="/(main)" style={styles.link}>
        <Text style={styles.linkText}>← Return to the tavern</Text>
      </Link>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  rune: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes['3xl'],
    color: Colors.midnightViolet,
    marginBottom: 16,
  },
  title: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.xl,
    color: Colors.midnightViolet,
    letterSpacing: 1,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontFamily: FontFamilies.subtitleItalic,
    fontSize: FontSizes.base,
    color: Colors.textMuted,
    textAlign: 'center',
    marginBottom: 32,
  },
  link: {},
  linkText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.base,
    color: Colors.fern,
    textDecorationLine: 'underline',
  },
});
