import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../../../constants/Colors';
import { FontFamilies, FontSizes } from '../../../../constants/Fonts';
import { Card } from '../../../../components/ui/Card';
import { Badge } from '../../../../components/ui/Badge';
import { Button } from '../../../../components/ui/Button';

type Participant = {
  id: string;
  name: string;
  initiative: number;
  hp: { current: number; maximum: number };
  type: 'player' | 'npc' | 'monster';
  conditions: string[];
};

const DEMO_PARTICIPANTS: Participant[] = [
  { id: '1', name: 'Braum', initiative: 20, hp: { current: 36, maximum: 46 }, type: 'player', conditions: [] },
  { id: '2', name: 'Lyra', initiative: 17, hp: { current: 28, maximum: 35 }, type: 'player', conditions: [] },
  { id: '3', name: 'Klarg', initiative: 15, hp: { current: 48, maximum: 65 }, type: 'monster', conditions: [] },
  { id: '4', name: 'Goblin 1', initiative: 12, hp: { current: 7, maximum: 7 }, type: 'monster', conditions: [] },
  { id: '5', name: 'Goblin 2', initiative: 12, hp: { current: 0, maximum: 7 }, type: 'monster', conditions: ['dead'] },
  { id: '6', name: 'Sildar', initiative: 8, hp: { current: 15, maximum: 27 }, type: 'npc', conditions: ['restrained'] },
];

const CONDITIONS = ['poisoned', 'stunned', 'blinded', 'charmed', 'frightened', 'restrained', 'paralyzed', 'exhaustion'];

export default function EncounterRunner() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [participants, setParticipants] = useState<Participant[]>(
    [...DEMO_PARTICIPANTS].sort((a, b) => b.initiative - a.initiative)
  );
  const [currentTurn, setCurrentTurn] = useState(0);
  const [round, setRound] = useState(1);
  const [status, setStatus] = useState<'setup' | 'active' | 'completed'>('active');
  const [showAddHP, setShowAddHP] = useState<string | null>(null);
  const [hpDelta, setHpDelta] = useState('');

  const alive = participants.filter((p) => !p.conditions.includes('dead'));
  const current = alive[currentTurn % alive.length];

  const nextTurn = () => {
    const next = (currentTurn + 1) % alive.length;
    if (next === 0) setRound((r) => r + 1);
    setCurrentTurn(next);
  };

  const applyHP = (id: string, delta: number) => {
    setParticipants((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const newHP = Math.max(0, Math.min(p.hp.maximum, p.hp.current + delta));
        const conditions = newHP === 0 ? [...new Set([...p.conditions, 'dead'])] : p.conditions.filter((c) => c !== 'dead');
        return { ...p, hp: { ...p.hp, current: newHP }, conditions };
      })
    );
    setShowAddHP(null);
    setHpDelta('');
  };

  const typeColor = (type: string) => ({
    player: Colors.darkSlateGreen,
    npc: Colors.fern,
    monster: '#6B1A1A',
  }[type] ?? Colors.darkSlateGreen);

  return (
    <SafeAreaView style={styles.container}>
      {/* Round banner */}
      <LinearGradient
        colors={[Colors.midnightViolet, '#3D0249']}
        style={styles.roundBanner}
      >
        <Text style={styles.roundLabel}>Round</Text>
        <Text style={styles.roundNum}>{round}</Text>
        {current && (
          <View style={styles.currentTurn}>
            <Text style={styles.currentLabel}>Current Turn:</Text>
            <Text style={styles.currentName}>{current.name}</Text>
          </View>
        )}
        <Button
          label="Next Turn →"
          onPress={nextTurn}
          variant="primary"
          size="sm"
          style={styles.nextBtn}
        />
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {participants.map((p, idx) => {
          const isAlive = !p.conditions.includes('dead');
          const isCurrent = isAlive && alive[currentTurn % alive.length]?.id === p.id;
          const hpPct = p.hp.maximum > 0 ? p.hp.current / p.hp.maximum : 0;
          const hpColor = hpPct > 0.5 ? Colors.fern : hpPct > 0.25 ? '#B8860B' : Colors.error;

          return (
            <View
              key={p.id}
              style={[
                styles.participantCard,
                isCurrent && styles.participantCardActive,
                !isAlive && styles.participantCardDead,
              ]}
            >
              <View style={styles.initBadge}>
                <Text style={styles.initNum}>{p.initiative}</Text>
                <Text style={styles.initLabel}>Init</Text>
              </View>

              <View style={styles.participantInfo}>
                <View style={styles.nameRow}>
                  <Text style={[styles.participantName, !isAlive && styles.deadText]}>
                    {p.name}
                  </Text>
                  <Badge
                    label={p.type}
                    variant={p.type === 'player' ? 'green' : p.type === 'monster' ? 'violet' : 'gold'}
                  />
                </View>

                {/* HP bar */}
                <View style={styles.hpRow}>
                  <View style={styles.hpBar}>
                    <View
                      style={[styles.hpFill, { width: `${hpPct * 100}%` as any, backgroundColor: hpColor }]}
                    />
                  </View>
                  <Text style={styles.hpText}>
                    {p.hp.current}/{p.hp.maximum}
                  </Text>
                </View>

                {p.conditions.filter((c) => c !== 'dead').length > 0 && (
                  <View style={styles.condRow}>
                    {p.conditions.filter((c) => c !== 'dead').map((c) => (
                      <Badge key={c} label={c} variant="gold" style={{ marginRight: 4 }} />
                    ))}
                  </View>
                )}
              </View>

              {/* HP controls */}
              <View style={styles.hpControls}>
                <TouchableOpacity
                  style={[styles.hpBtn, styles.hpBtnDmg]}
                  onPress={() => applyHP(p.id, -1)}
                >
                  <Text style={styles.hpBtnText}>-</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.hpBtn, styles.hpBtnHeal]}
                  onPress={() => applyHP(p.id, 1)}
                >
                  <Text style={styles.hpBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  roundBanner: {
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  roundLabel: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.xs,
    color: Colors.lightGold,
    opacity: 0.7,
  },
  roundNum: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes['2xl'],
    color: Colors.lightGold,
    letterSpacing: 1,
    width: 40,
  },
  currentTurn: { flex: 1 },
  currentLabel: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.xs,
    color: 'rgba(244,253,175,0.6)',
  },
  currentName: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.md,
    color: Colors.limeCream,
  },
  nextBtn: { alignSelf: 'center' },
  list: { padding: 16 },
  participantCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFEF5',
    borderRadius: 14,
    marginBottom: 10,
    padding: 14,
    borderWidth: 1.5,
    borderColor: Colors.lightGold,
    shadowColor: Colors.midnightViolet,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    gap: 10,
  },
  participantCardActive: {
    borderColor: Colors.lightGold,
    backgroundColor: 'rgba(239,221,141,0.15)',
    shadowOpacity: 0.2,
  },
  participantCardDead: {
    opacity: 0.45,
  },
  initBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.midnightViolet,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initNum: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.base,
    color: Colors.lightGold,
    lineHeight: 18,
  },
  initLabel: {
    fontFamily: FontFamilies.body,
    fontSize: 9,
    color: 'rgba(239,221,141,0.6)',
  },
  participantInfo: { flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  participantName: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.base,
    color: Colors.midnightViolet,
    flex: 1,
  },
  deadText: { opacity: 0.4, textDecorationLine: 'line-through' },
  hpRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  hpBar: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(101,116,58,0.2)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  hpFill: { height: '100%', borderRadius: 3 },
  hpText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
    width: 42,
    textAlign: 'right',
  },
  condRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 4, gap: 4 },
  hpControls: { gap: 4 },
  hpBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hpBtnDmg: { backgroundColor: '#6B1A1A' },
  hpBtnHeal: { backgroundColor: Colors.fern },
  hpBtnText: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.lg,
    color: Colors.limeCream,
    lineHeight: 22,
  },
});
