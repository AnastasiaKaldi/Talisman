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

const DM_TOOLS = [
  {
    icon: '📝',
    title: 'Session Notes',
    desc: 'Rich-text notepad with colors, headers, and images',
    route: '/(main)/dm/notepad',
    color: '#2A1A2E',
  },
  {
    icon: '⚔️',
    title: 'Encounters',
    desc: 'Initiative tracker and combat manager',
    route: '/(main)/dm/encounter',
    color: '#1E3030',
  },
  {
    icon: '🗺️',
    title: 'Maps',
    desc: 'Upload and annotate your campaign maps',
    route: '/(main)/dm/maps',
    color: '#2A3520',
  },
];

const DM_TIPS = [
  'Start each session with a dramatic hook to pull players in.',
  'Always have 3 random encounter ideas in your back pocket.',
  'Let player choices actually change the world around them.',
  'NPCs feel real when they want something specific.',
];

export default function DMDashboard() {
  const [tipIndex] = React.useState(() => Math.floor(Math.random() * DM_TIPS.length));

  return (
    <LinearGradient colors={['#1A0D1C', '#210124', '#2A1A2E']} style={styles.container}>
      <SafeAreaView style={styles.safe}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerSub}>Welcome to</Text>
            <Text style={styles.headerTitle}>DM Hub</Text>
            <Text style={styles.headerDesc}>
              Everything you need to run your session
            </Text>
          </View>

          {/* Tip of the day */}
          <Card variant="gold" style={styles.tipCard} padding={20}>
            <Text style={styles.tipLabel}>✦  DM Tip</Text>
            <Text style={styles.tipText}>{DM_TIPS[tipIndex]}</Text>
          </Card>

          {/* Tools */}
          <Text style={styles.sectionTitle}>Your Tools</Text>
          {DM_TOOLS.map((tool) => (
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

          {/* DM checklist */}
          <Card variant="dark" style={styles.checklistCard} padding={20}>
            <Text style={styles.checklistTitle}>Session Prep Checklist</Text>
            {[
              'Review last session notes',
              'Prepare 2–3 encounters',
              'Load your maps',
              'Know your NPCs',
              'Have a session hook ready',
            ].map((item, i) => (
              <View key={i} style={styles.checkItem}>
                <View style={styles.checkbox} />
                <Text style={styles.checkText}>{item}</Text>
              </View>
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
    color: Colors.lightGold,
    letterSpacing: 2,
    marginTop: 2,
  },
  headerDesc: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: 'rgba(244,253,175,0.6)',
    marginTop: 6,
  },
  tipCard: { marginHorizontal: 20, marginTop: 16 },
  tipLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.xs,
    color: Colors.midnightViolet,
    letterSpacing: 1.5,
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  tipText: {
    fontFamily: FontFamilies.subtitleItalic,
    fontSize: FontSizes.base,
    color: Colors.midnightViolet,
    lineHeight: 24,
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
    borderColor: 'rgba(239,221,141,0.15)',
  },
  toolIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(239,221,141,0.12)',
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
  checklistCard: { marginHorizontal: 20, marginTop: 24 },
  checklistTitle: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.md,
    color: Colors.lightGold,
    marginBottom: 14,
  },
  checkItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: Colors.fern,
    marginRight: 12,
  },
  checkText: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: Colors.limeCream,
    opacity: 0.85,
  },
});
