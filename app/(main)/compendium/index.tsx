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
import { Colors } from '../../../constants/Colors';
import { FontFamilies, FontSizes } from '../../../constants/Fonts';
import { Card } from '../../../components/ui/Card';

const SECTIONS = [
  {
    icon: '🧝',
    title: 'Races',
    desc: 'Humans, Elves, Dwarves, and more. Learn what makes each species unique.',
    count: '9 races',
    route: '/(main)/compendium/races',
    color: '#2A3520',
  },
  {
    icon: '⚔️',
    title: 'Classes',
    desc: 'From Barbarian to Wizard — find your adventuring calling.',
    count: '12 classes',
    route: '/(main)/compendium/classes',
    color: '#1A2A3A',
  },
  {
    icon: '⚡',
    title: 'Game Mechanics',
    desc: 'Dice rolling, ability checks, combat, spells — explained simply.',
    count: '8 topics',
    route: '/(main)/compendium/mechanics',
    color: '#2A1A3A',
  },
  {
    icon: '🌍',
    title: 'Lore & World',
    desc: 'The Forgotten Realms, gods, factions, and history.',
    count: '6 topics',
    route: '/(main)/compendium/lore',
    color: '#1E3030',
  },
];

export default function CompendiumIndex() {
  return (
    <LinearGradient colors={['#2A3520', '#394F49', '#2A3B36']} style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={styles.rune}>✦</Text>
            <Text style={styles.title}>Compendium</Text>
            <Text style={styles.subtitle}>
              Everything you need to know about Dungeons & Dragons, explained simply.
            </Text>
          </View>

          <Card variant="gold" style={styles.newToCard} padding={20}>
            <Text style={styles.newToTitle}>New to D&D?</Text>
            <Text style={styles.newToText}>
              Start with Game Mechanics to understand how the game works, then explore Races and Classes to build your first character.
            </Text>
            <TouchableOpacity
              style={styles.newToBtn}
              onPress={() => router.push('/(main)/compendium/mechanics')}
            >
              <Text style={styles.newToBtnText}>Start here →</Text>
            </TouchableOpacity>
          </Card>

          <Text style={styles.sectionTitle}>Browse Topics</Text>

          {SECTIONS.map((section) => (
            <TouchableOpacity
              key={section.title}
              onPress={() => router.push(section.route as any)}
              activeOpacity={0.85}
            >
              <View style={[styles.sectionCard, { backgroundColor: section.color }]}>
                <View style={styles.sectionIconWrap}>
                  <Text style={styles.sectionIcon}>{section.icon}</Text>
                </View>
                <View style={styles.sectionInfo}>
                  <Text style={styles.sectionName}>{section.title}</Text>
                  <Text style={styles.sectionDesc} numberOfLines={2}>{section.desc}</Text>
                  <Text style={styles.sectionCount}>{section.count}</Text>
                </View>
                <Text style={styles.sectionArrow}>›</Text>
              </View>
            </TouchableOpacity>
          ))}

          <View style={{ height: 32 }} />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1 },
  scroll: { paddingBottom: 32 },
  header: { padding: 24, alignItems: 'center', paddingBottom: 16 },
  rune: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.xl,
    color: Colors.lightGold,
    marginBottom: 4,
  },
  title: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes['3xl'],
    color: Colors.lightGold,
    letterSpacing: 3,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: FontFamilies.subtitleItalic,
    fontSize: FontSizes.base,
    color: 'rgba(244,253,175,0.7)',
    textAlign: 'center',
    lineHeight: 22,
  },
  newToCard: { marginHorizontal: 20, marginBottom: 8 },
  newToTitle: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.lg,
    color: Colors.midnightViolet,
    marginBottom: 8,
  },
  newToText: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: Colors.midnightViolet,
    lineHeight: 22,
    opacity: 0.8,
    marginBottom: 12,
  },
  newToBtn: { alignSelf: 'flex-start' },
  newToBtnText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.base,
    color: Colors.midnightViolet,
    textDecorationLine: 'underline',
  },
  sectionTitle: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.md,
    color: Colors.lightGold,
    letterSpacing: 1,
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 12,
  },
  sectionCard: {
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(244,253,175,0.1)',
  },
  sectionIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(244,253,175,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  sectionIcon: { fontSize: 28 },
  sectionInfo: { flex: 1 },
  sectionName: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.md,
    color: Colors.limeCream,
    marginBottom: 4,
  },
  sectionDesc: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: 'rgba(244,253,175,0.6)',
    lineHeight: 18,
    marginBottom: 4,
  },
  sectionCount: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.xs,
    color: Colors.lightGold,
    letterSpacing: 0.8,
  },
  sectionArrow: {
    fontFamily: FontFamilies.title,
    fontSize: 28,
    color: Colors.lightGold,
    opacity: 0.5,
  },
});
