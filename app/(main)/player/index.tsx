import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../../constants/Colors';
import { FontFamilies, FontSizes } from '../../../constants/Fonts';
import { Card } from '../../../components/ui/Card';

const { width } = Dimensions.get('window');

const PLAYER_TOOLS = [
  {
    icon: '🧙',
    title: 'My Characters',
    desc: 'Manage your character sheets',
    route: '/(main)/player/character',
    color: Colors.darkSlateGreen,
  },
  {
    icon: '🎲',
    title: 'Dice Roller',
    desc: 'Roll d4, d6, d8, d10, d12, d20',
    route: '/(main)/player/dice',
    color: '#2A3520',
  },
  {
    icon: '📓',
    title: 'My Notes',
    desc: 'Personal campaign journal',
    route: '/(main)/player/notepad',
    color: '#1E2E3E',
  },
];

const DICE_QUICK = ['d4', 'd6', 'd8', 'd10', 'd12', 'd20'];

export default function PlayerDashboard() {
  return (
    <LinearGradient colors={['#1E3030', '#394F49', '#2A3B36']} style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={styles.headerSub}>Welcome to</Text>
            <Text style={styles.headerTitle}>Player Hub</Text>
            <Text style={styles.headerDesc}>Your personal adventure toolkit</Text>
          </View>

          {/* Quick dice roll */}
          <Card variant="gold" style={styles.diceCard} padding={18}>
            <Text style={styles.diceCardTitle}>Quick Dice Roll</Text>
            <View style={styles.diceRow}>
              {DICE_QUICK.map((die) => (
                <TouchableOpacity
                  key={die}
                  style={styles.dieBtn}
                  onPress={() => router.push('/(main)/player/dice')}
                >
                  <Text style={styles.dieBtnText}>{die}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Card>

          <Text style={styles.sectionTitle}>Your Tools</Text>
          {PLAYER_TOOLS.map((tool) => (
            <TouchableOpacity
              key={tool.title}
              onPress={() => router.push(tool.route as any)}
              activeOpacity={0.85}
            >
              <View style={[styles.toolCard, { backgroundColor: tool.color }]}>
                <View style={styles.toolIconWrap}>
                  <Text style={styles.toolIcon}>{tool.icon}</Text>
                </View>
                <View style={styles.toolInfo}>
                  <Text style={styles.toolTitle}>{tool.title}</Text>
                  <Text style={styles.toolDesc}>{tool.desc}</Text>
                </View>
                <Text style={styles.toolArrow}>›</Text>
              </View>
            </TouchableOpacity>
          ))}

          {/* Player tips */}
          <Card variant="dark" style={styles.tipsCard} padding={20}>
            <Text style={styles.tipsTitle}>💡 Player Tips</Text>
            {[
              'Always describe what your character does, not just the mechanics.',
              'Keep track of your spell slots and abilities between rests.',
              'Talk to NPCs — the best quests are found in conversation.',
              'Failure makes the story more interesting. Embrace the dice.',
            ].map((tip, i) => (
              <Text key={i} style={styles.tipText}>✦  {tip}</Text>
            ))}
          </Card>

          <View style={{ height: 24 }} />
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1 },
  scroll: { paddingBottom: 32 },
  header: { padding: 24, paddingBottom: 8 },
  headerSub: {
    fontFamily: FontFamilies.subtitleItalic,
    fontSize: FontSizes.base,
    color: Colors.lightGold,
    opacity: 0.7,
  },
  headerTitle: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes['3xl'],
    color: Colors.limeCream,
    letterSpacing: 2,
    marginTop: 2,
  },
  headerDesc: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: 'rgba(244,253,175,0.6)',
    marginTop: 6,
  },
  diceCard: { marginHorizontal: 20, marginTop: 16 },
  diceCardTitle: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.md,
    color: Colors.midnightViolet,
    marginBottom: 12,
  },
  diceRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  dieBtn: {
    backgroundColor: Colors.midnightViolet,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  dieBtnText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.sm,
    color: Colors.lightGold,
    letterSpacing: 0.5,
  },
  sectionTitle: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.md,
    color: Colors.lightGold,
    letterSpacing: 1,
    paddingHorizontal: 20,
    marginTop: 28,
    marginBottom: 12,
  },
  toolCard: {
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(244,253,175,0.12)',
  },
  toolIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(244,253,175,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  toolIcon: { fontSize: 26 },
  toolInfo: { flex: 1 },
  toolTitle: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.md,
    color: Colors.limeCream,
  },
  toolDesc: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: 'rgba(244,253,175,0.6)',
    marginTop: 3,
  },
  toolArrow: {
    fontFamily: FontFamilies.title,
    fontSize: 28,
    color: Colors.lightGold,
    opacity: 0.5,
  },
  tipsCard: { marginHorizontal: 20, marginTop: 24 },
  tipsTitle: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.md,
    color: Colors.lightGold,
    marginBottom: 14,
  },
  tipText: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: 'rgba(244,253,175,0.8)',
    lineHeight: 24,
    marginBottom: 8,
  },
});
