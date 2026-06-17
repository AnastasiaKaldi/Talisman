import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { FontFamilies, FontSizes } from '../../constants/Fonts';
import Ferrofluid from '../../components/effects/Ferrofluid';

const CONTENT_MAX = 680;

type FeatherIconName = React.ComponentProps<typeof Feather>['name'];

const PRIMARY_NAV: {
  label: string;
  title: string;
  desc: string;
  route: string;
  icon: FeatherIconName;
  accent: string;
}[] = [
  {
    label: 'DUNGEON MASTER',
    title: 'DM Hub',
    desc: 'Notes, encounters, and campaign maps',
    route: '/(main)/dm',
    icon: 'layers',
    accent: Colors.midnightViolet,
  },
  {
    label: 'PLAYER',
    title: 'Characters',
    desc: 'Build and manage your character sheets',
    route: '/(main)/player/character',
    icon: 'user',
    accent: Colors.darkSlateGreen,
  },
  {
    label: 'PLAYER',
    title: 'Dice Roller',
    desc: 'd4 through d100 with modifiers',
    route: '/(main)/player/dice',
    icon: 'hexagon',
    accent: Colors.fern,
  },
  {
    label: 'REFERENCE',
    title: 'Compendium',
    desc: 'Races, classes, mechanics, and lore',
    route: '/(main)/compendium',
    icon: 'book-open',
    accent: '#4A3060',
  },
];

const COMPENDIUM_ITEMS: {
  title: string;
  sub: string;
  icon: FeatherIconName;
  route: string;
}[] = [
  { title: 'Races', sub: '9 lineages', icon: 'users', route: '/(main)/compendium/races' },
  { title: 'Classes', sub: '12 archetypes', icon: 'award', route: '/(main)/compendium/classes' },
  { title: 'Mechanics', sub: 'Core rules', icon: 'zap', route: '/(main)/compendium/mechanics' },
  { title: 'Lore', sub: 'The Realms', icon: 'globe', route: '/(main)/compendium/lore' },
];

export default function HomeScreen() {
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
        mixBlendMode="multiply"
      />
      <SafeAreaView style={styles.safe}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.inner}>

            {/* ── Wordmark ── */}
            <View style={styles.wordmarkRow}>
              <View style={styles.wordmarkRule} />
              <Text style={styles.wordmark}>TALISMAN</Text>
              <View style={styles.wordmarkRule} />
            </View>
            <Text style={styles.tagline}>Your companion for every adventure</Text>

            {/* ── Profile link ── */}
            <TouchableOpacity
              style={styles.profileBtn}
              onPress={() => router.push('/(auth)/login')}
            >
              <Feather name="user" size={16} color={Colors.midnightViolet} />
              <Text style={styles.profileBtnText}>Sign in</Text>
            </TouchableOpacity>

            {/* ── Hero ── */}
            <View style={styles.heroBanner}>
              <LinearGradient
                colors={[Colors.midnightViolet, '#2E0638', Colors.midnightViolet]}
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

            {/* ── Navigate section ── */}
            <View style={styles.sectionHeadRow}>
              <Text style={styles.sectionHead}>NAVIGATE</Text>
              <View style={styles.sectionHeadRule} />
            </View>

            {PRIMARY_NAV.map((item) => (
              <TouchableOpacity
                key={item.title}
                style={styles.navCard}
                onPress={() => router.push(item.route as any)}
                activeOpacity={0.72}
              >
                <View style={[styles.navAccent, { backgroundColor: item.accent }]} />
                <View style={styles.navBody}>
                  <View style={[styles.navIconWrap, { borderColor: item.accent + '28' }]}>
                    <Feather name={item.icon} size={18} color={item.accent} />
                  </View>
                  <View style={styles.navText}>
                    <Text style={styles.navLabel}>{item.label}</Text>
                    <Text style={styles.navTitle}>{item.title}</Text>
                    <Text style={styles.navDesc}>{item.desc}</Text>
                  </View>
                  <Feather name="chevron-right" size={18} color={Colors.textMuted} />
                </View>
              </TouchableOpacity>
            ))}

            {/* ── Compendium quick-links ── */}
            <View style={[styles.sectionHeadRow, { marginTop: 36 }]}>
              <Text style={styles.sectionHead}>COMPENDIUM</Text>
              <View style={styles.sectionHeadRule} />
            </View>

            <View style={styles.compGrid}>
              {COMPENDIUM_ITEMS.map((item) => (
                <TouchableOpacity
                  key={item.title}
                  style={styles.compCell}
                  onPress={() => router.push(item.route as any)}
                  activeOpacity={0.72}
                >
                  <View style={styles.compIconWrap}>
                    <Feather name={item.icon} size={16} color={Colors.fern} />
                  </View>
                  <Text style={styles.compTitle}>{item.title}</Text>
                  <Text style={styles.compSub}>{item.sub}</Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* ── New to D&D ── */}
            <View style={styles.learnCard}>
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
            </View>

            <View style={{ height: 40 }} />
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.limeCream,
  },
  safe: { flex: 1, zIndex: 1 },
  scroll: { flexGrow: 1 },
  inner: {
    maxWidth: CONTENT_MAX,
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingTop: 28,
  },

  // ── Wordmark ──
  wordmarkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  wordmarkRule: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.midnightViolet,
    opacity: 0.18,
  },
  wordmark: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes['2xl'],
    color: Colors.midnightViolet,
    letterSpacing: 8,
    paddingHorizontal: 16,
  },
  tagline: {
    fontFamily: FontFamilies.subtitleItalic,
    fontSize: FontSizes.sm,
    color: Colors.fern,
    textAlign: 'center',
    marginBottom: 16,
  },

  // ── Profile ──
  profileBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    gap: 5,
    marginBottom: 20,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(33,1,36,0.14)',
  },
  profileBtnText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.xs,
    color: Colors.midnightViolet,
    letterSpacing: 0.4,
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
    borderColor: 'rgba(239,221,141,0.35)',
  },
  heroCornerTR: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 18,
    height: 18,
    borderTopWidth: 1.5,
    borderRightWidth: 1.5,
    borderColor: 'rgba(239,221,141,0.35)',
  },
  heroCornerBL: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    width: 18,
    height: 18,
    borderBottomWidth: 1.5,
    borderLeftWidth: 1.5,
    borderColor: 'rgba(239,221,141,0.35)',
  },
  heroCornerBR: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    width: 18,
    height: 18,
    borderBottomWidth: 1.5,
    borderRightWidth: 1.5,
    borderColor: 'rgba(239,221,141,0.35)',
  },
  heroEyebrow: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.xs,
    color: Colors.lightGold,
    letterSpacing: 5,
    opacity: 0.65,
    marginBottom: 16,
  },
  heroTitle: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes['2xl'],
    color: Colors.lightGold,
    letterSpacing: 1.5,
    textAlign: 'center',
    lineHeight: 42,
    marginBottom: 16,
  },
  heroRule: {
    width: 40,
    height: 1,
    backgroundColor: Colors.lightGold,
    opacity: 0.3,
    marginBottom: 14,
  },
  heroBody: {
    fontFamily: FontFamilies.subtitleItalic,
    fontSize: FontSizes.base,
    color: 'rgba(244,253,175,0.7)',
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
    color: Colors.midnightViolet,
    letterSpacing: 3,
    marginRight: 12,
    opacity: 0.55,
  },
  sectionHeadRule: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.midnightViolet,
    opacity: 0.1,
  },

  // ── Nav cards ──
  navCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFEF8',
    borderRadius: 14,
    marginBottom: 10,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(239,221,141,0.45)',
    shadowColor: Colors.midnightViolet,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  navAccent: {
    width: 3,
  },
  navBody: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 14,
    gap: 12,
  },
  navIconWrap: {
    width: 42,
    height: 42,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.025)',
    flexShrink: 0,
  },
  navText: { flex: 1 },
  navLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 9,
    color: Colors.textMuted,
    letterSpacing: 1.8,
    marginBottom: 3,
  },
  navTitle: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.md,
    color: Colors.midnightViolet,
    marginBottom: 2,
  },
  navDesc: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    lineHeight: 18,
  },

  // ── Compendium grid ──
  compGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 12,
  },
  compCell: {
    width: '48%',
    backgroundColor: '#FFFEF8',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(239,221,141,0.45)',
    shadowColor: Colors.midnightViolet,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 1,
  },
  compIconWrap: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: 'rgba(101,116,58,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  compTitle: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.base,
    color: Colors.midnightViolet,
    marginBottom: 2,
  },
  compSub: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
  },

  // ── Learn card ──
  learnCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFEF8',
    borderRadius: 14,
    marginTop: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(101,116,58,0.25)',
    shadowColor: Colors.midnightViolet,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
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
