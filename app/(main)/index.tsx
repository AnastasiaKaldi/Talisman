import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { FontFamilies, FontSizes } from '../../constants/Fonts';
import Ferrofluid from '../../components/effects/Ferrofluid';
import GlassCard from '../../components/ui/GlassCard';
import SideDrawer from '../../components/ui/SideDrawer';
import ChromaGrid, { ChromaItem } from '../../components/ui/ChromaGrid';

const CONTENT_MAX = 680;

const COMPENDIUM_ITEMS: ChromaItem[] = [
  {
    image: require('../../assets/images/race.jpg'),
    title: 'Races',
    handle: '9 Lineages',
    subtitle: 'Elves, dwarves, halflings — your ancestry shapes your abilities, traits, and story.',
    borderColor: Colors.darkSlateGreen,
    gradient: `linear-gradient(145deg, #394F49, ${Colors.midnightViolet})`,
    route: '/(main)/compendium/races',
  },
  {
    image: require('../../assets/images/classes.jpg'),
    title: 'Classes',
    handle: '12 Archetypes',
    subtitle: 'Wizard, rogue, paladin — your class defines how you fight, cast, and shape the world.',
    borderColor: '#4A3060',
    gradient: `linear-gradient(210deg, #4A3060, ${Colors.midnightViolet})`,
    route: '/(main)/compendium/classes',
  },
  {
    image: require('../../assets/images/mechanics.jpg'),
    title: 'Mechanics',
    handle: 'Core Rules',
    subtitle: 'Ability checks, combat, conditions — the fundamental systems behind every session.',
    borderColor: Colors.fern,
    gradient: `linear-gradient(165deg, ${Colors.fern}, ${Colors.midnightViolet})`,
    route: '/(main)/compendium/mechanics',
  },
  {
    image: require('../../assets/images/Lore.jpg'),
    title: 'Lore',
    handle: 'The Realms',
    subtitle: 'Planes, deities, factions — histories that make your world feel real.',
    borderColor: Colors.lightGold,
    gradient: `linear-gradient(195deg, ${Colors.darkSlateGreen}, ${Colors.midnightViolet})`,
    route: '/(main)/compendium/lore',
  },
];

export default function HomeScreen() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <View style={styles.container}>
      <Ferrofluid
        colors={['#210124', '#394F49', '#65743A', '#EFDD8D', '#4A3060']}
        speed={0.25}
        scale={1.5}
        turbulence={0.9}
        fluidity={0.12}
        rimWidth={0.22}
        sharpness={2.2}
        shimmer={1.2}
        glow={2.5}
        flowDirection="down"
        opacity={0.9}
        mouseInteraction
        mouseStrength={1.5}
        mouseRadius={0.4}
        mouseDampening={0.12}
        mixBlendMode="screen"
      />
      <SafeAreaView style={styles.safe}>

        {/* ── Fixed header ── */}
        <View style={styles.header}>
          <View style={styles.headerCenter}>
            <Text style={styles.wordmark}>TALISMAN</Text>
            <Text style={styles.tagline}>Your companion for every adventure</Text>
          </View>
          <TouchableOpacity
            style={styles.hamburger}
            onPress={() => setDrawerOpen(true)}
            activeOpacity={0.7}
          >
            <Image
              source={require('../../assets/images/d20.png')}
              style={styles.d20Logo}
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.inner}>

            {/* ── Hero ── */}
            <View style={styles.heroBanner}>
              <LinearGradient
                colors={[Colors.limeCream, '#EEF8A0', Colors.limeCream]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.heroGradient}
              >
                <View style={styles.heroCornerTL} />
                <View style={styles.heroCornerTR} />
                <View style={styles.heroCornerBL} />
                <View style={styles.heroCornerBR} />

                <Text style={styles.heroEyebrow}>— WELCOME —</Text>
                <Text style={styles.heroTitle}>Your Adventure{'\n'}Begins Here</Text>
                <View style={styles.heroRule} />
                <Text style={styles.heroBody}>
                  Everything a Dungeon Master and player needs, in one place.
                </Text>
              </LinearGradient>
            </View>

            {/* ── Compendium quick-links ── */}
            <View style={[styles.sectionHeadRow, { marginTop: 52 }]}>
              <Text style={styles.sectionHead}>COMPENDIUM</Text>
              <View style={styles.sectionHeadRule} />
            </View>

            <ChromaGrid items={COMPENDIUM_ITEMS} radius={280} columns={2} rows={2} />

            {/* ── New to D&D ── */}
            <GlassCard borderRadius={14} style={styles.learnCard}>
              <View style={styles.learnAccent} />
              <View style={styles.learnBody}>
                <Text style={styles.learnLabel}>NEW TO D&D?</Text>
                <Text style={styles.learnTitle}>Learn the Basics</Text>
                <Text style={styles.learnText}>
                  D&D is a collaborative storytelling game. One player creates the world; the others explore it as heroes. Start here to understand how it works.
                </Text>
                <TouchableOpacity
                  style={styles.learnBtn}
                  onPress={() => router.push('/(main)/compendium/mechanics')}
                >
                  <Text style={styles.learnBtnText}>Start reading</Text>
                  <Feather name="arrow-right" size={13} color={Colors.fern} style={{ marginLeft: 4 }} />
                </TouchableOpacity>
              </View>
            </GlassCard>

            <View style={{ height: 40 }} />
          </View>
        </ScrollView>
      </SafeAreaView>

      {/* Side drawer — rendered last so it sits above everything */}
      <SideDrawer visible={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.midnightViolet,
  },
  safe: { flex: 1, zIndex: 1 },
  scroll: { flexGrow: 1 },
  inner: {
    maxWidth: CONTENT_MAX,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
  },

  // ── Header ──
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(239,221,141,0.12)',
    gap: 12,
  },
  d20Logo: {
    width: 46,
    height: 46,
    tintColor: Colors.lightGold,
    opacity: 0.88,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  wordmark: {
    fontFamily: FontFamilies.title,
    fontSize: 28,
    color: Colors.lightGold,
    letterSpacing: 8,
  },
  tagline: {
    fontFamily: FontFamilies.subtitleItalic,
    fontSize: FontSizes.xs,
    color: 'rgba(244,253,175,0.55)',
    marginTop: 2,
  },
  hamburger: {
    padding: 6,
  },

  // ── Hero ──
  heroBanner: {
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: 32,
    shadowColor: Colors.midnightViolet,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  heroGradient: {
    paddingVertical: 40,
    paddingHorizontal: 32,
    alignItems: 'center',
    position: 'relative',
  },
  heroCornerTL: {
    position: 'absolute',
    top: 12,
    left: 12,
    width: 18,
    height: 18,
    borderTopWidth: 1.5,
    borderLeftWidth: 1.5,
    borderColor: 'rgba(33,1,36,0.25)',
  },
  heroCornerTR: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 18,
    height: 18,
    borderTopWidth: 1.5,
    borderRightWidth: 1.5,
    borderColor: 'rgba(33,1,36,0.25)',
  },
  heroCornerBL: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    width: 18,
    height: 18,
    borderBottomWidth: 1.5,
    borderLeftWidth: 1.5,
    borderColor: 'rgba(33,1,36,0.25)',
  },
  heroCornerBR: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    width: 18,
    height: 18,
    borderBottomWidth: 1.5,
    borderRightWidth: 1.5,
    borderColor: 'rgba(33,1,36,0.25)',
  },
  heroEyebrow: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.xs,
    color: Colors.midnightViolet,
    letterSpacing: 5,
    opacity: 0.5,
    marginBottom: 16,
  },
  heroTitle: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes['2xl'],
    color: Colors.midnightViolet,
    letterSpacing: 1.5,
    textAlign: 'center',
    lineHeight: 42,
    marginBottom: 16,
  },
  heroRule: {
    width: 40,
    height: 1,
    backgroundColor: Colors.midnightViolet,
    opacity: 0.2,
    marginBottom: 14,
  },
  heroBody: {
    fontFamily: FontFamilies.subtitleItalic,
    fontSize: FontSizes.base,
    color: 'rgba(33,1,36,0.65)',
    textAlign: 'center',
    lineHeight: 24,
  },

  // ── Section header ──
  sectionHeadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionHead: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.xs,
    color: Colors.lightGold,
    letterSpacing: 3,
    marginRight: 12,
    opacity: 0.55,
  },
  sectionHeadRule: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.lightGold,
    opacity: 0.18,
  },


  // ── Learn card ──
  learnCard: {
    flexDirection: 'row',
    marginTop: 8,
  },
  learnAccent: {
    width: 3,
    backgroundColor: Colors.fern,
  },
  learnBody: {
    flex: 1,
    padding: 20,
  },
  learnLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 9,
    color: Colors.fern,
    letterSpacing: 2,
    marginBottom: 6,
  },
  learnTitle: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.lg,
    color: Colors.midnightViolet,
    marginBottom: 8,
  },
  learnText: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: Colors.text,
    lineHeight: 23,
    opacity: 0.75,
    marginBottom: 14,
  },
  learnBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  learnBtnText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.sm,
    color: Colors.fern,
    letterSpacing: 0.3,
  },
});
