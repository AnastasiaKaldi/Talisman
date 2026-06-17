import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../../constants/Colors';
import { FontFamilies, FontSizes } from '../../../constants/Fonts';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';

const { width } = Dimensions.get('window');

type DieType = 'd4' | 'd6' | 'd8' | 'd10' | 'd12' | 'd20' | 'd100';

const DICE: {
  type: DieType;
  sides: number;
  icon: string;
  color: string;
  desc: string;
}[] = [
  { type: 'd4', sides: 4, icon: '△', color: '#5C3317', desc: 'Caltrop' },
  { type: 'd6', sides: 6, icon: '□', color: Colors.darkSlateGreen, desc: 'Standard' },
  { type: 'd8', sides: 8, icon: '◇', color: '#1E3A5F', desc: 'Octahedron' },
  { type: 'd10', sides: 10, icon: '⬠', color: '#3D1A78', desc: 'Pentagonal' },
  { type: 'd12', sides: 12, icon: '⬡', color: '#1A4A2E', desc: 'Dodecahedron' },
  { type: 'd20', sides: 20, icon: '⬟', color: Colors.midnightViolet, desc: 'Icosahedron' },
  { type: 'd100', sides: 100, icon: '%', color: '#4A2000', desc: 'Percentile' },
];

type RollResult = {
  id: number;
  die: DieType;
  value: number;
  modifier: number;
  total: number;
  isCrit: boolean;
  isFumble: boolean;
  color: string;
};

let rollId = 0;

export default function DiceRoller() {
  const [selectedDie, setSelectedDie] = useState<(typeof DICE)[0]>(DICE[5]);
  const [diceCount, setDiceCount] = useState(1);
  const [modifier, setModifier] = useState(0);
  const [history, setHistory] = useState<RollResult[]>([]);
  const [isRolling, setIsRolling] = useState(false);
  const [lastRoll, setLastRoll] = useState<number | null>(null);
  const [customLabel, setCustomLabel] = useState('');

  const shakeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const roll = () => {
    if (isRolling) return;
    setIsRolling(true);

    Animated.sequence([
      Animated.parallel([
        Animated.spring(scaleAnim, { toValue: 1.3, useNativeDriver: true }),
        Animated.sequence([
          Animated.timing(shakeAnim, { toValue: 8, duration: 60, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: -8, duration: 60, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: 6, duration: 60, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: -6, duration: 60, useNativeDriver: true }),
          Animated.timing(shakeAnim, { toValue: 0, duration: 60, useNativeDriver: true }),
        ]),
      ]),
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }),
    ]).start(() => {
      const results: RollResult[] = Array.from({ length: diceCount }, () => {
        const value = Math.floor(Math.random() * selectedDie.sides) + 1;
        const total = value + modifier;
        return {
          id: ++rollId,
          die: selectedDie.type,
          value,
          modifier,
          total,
          isCrit: value === selectedDie.sides,
          isFumble: value === 1,
          color: selectedDie.color,
        };
      });

      const totalAll = results.reduce((s, r) => s + r.total, 0);
      setLastRoll(totalAll);
      setHistory((prev) => [...results.reverse(), ...prev].slice(0, 20));
      setIsRolling(false);
    });
  };

  const totalDisplay = lastRoll !== null ? lastRoll : '--';

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[Colors.midnightViolet, '#2A1030', Colors.midnightViolet]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Dice Roller</Text>

        {/* Main die display */}
        <Animated.View
          style={[
            styles.dieDisplay,
            {
              transform: [
                { translateX: shakeAnim },
                { scale: scaleAnim },
              ],
              backgroundColor: selectedDie.color,
            },
          ]}
        >
          <Text style={styles.dieDisplayIcon}>{selectedDie.icon}</Text>
          <Text style={styles.dieDisplayType}>{selectedDie.type}</Text>
        </Animated.View>

        <Text style={styles.resultDisplay}>{totalDisplay}</Text>
        {diceCount > 1 && lastRoll !== null && (
          <Text style={styles.resultSub}>
            {diceCount}{selectedDie.type}{modifier !== 0 ? (modifier > 0 ? `+${modifier}` : modifier) : ''}
          </Text>
        )}
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {/* Die selector */}
        <Text style={styles.sectionLabel}>Choose Die</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.diePicker}
        >
          {DICE.map((die) => (
            <TouchableOpacity
              key={die.type}
              style={[
                styles.diePickerItem,
                { backgroundColor: die.color },
                selectedDie.type === die.type && styles.diePickerItemActive,
              ]}
              onPress={() => setSelectedDie(die)}
            >
              <Text style={styles.diePickerIcon}>{die.icon}</Text>
              <Text style={styles.diePickerLabel}>{die.type}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Count and modifier */}
        <View style={styles.controls}>
          <View style={styles.controlGroup}>
            <Text style={styles.controlLabel}>Number of dice</Text>
            <View style={styles.counter}>
              <TouchableOpacity
                style={styles.counterBtn}
                onPress={() => setDiceCount((n) => Math.max(1, n - 1))}
              >
                <Text style={styles.counterBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.counterValue}>{diceCount}</Text>
              <TouchableOpacity
                style={styles.counterBtn}
                onPress={() => setDiceCount((n) => Math.min(20, n + 1))}
              >
                <Text style={styles.counterBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.controlGroup}>
            <Text style={styles.controlLabel}>Modifier</Text>
            <View style={styles.counter}>
              <TouchableOpacity
                style={styles.counterBtn}
                onPress={() => setModifier((m) => m - 1)}
              >
                <Text style={styles.counterBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.counterValue}>
                {modifier > 0 ? `+${modifier}` : modifier}
              </Text>
              <TouchableOpacity
                style={styles.counterBtn}
                onPress={() => setModifier((m) => m + 1)}
              >
                <Text style={styles.counterBtnText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Roll button */}
        <TouchableOpacity
          style={[styles.rollBtn, { backgroundColor: selectedDie.color }]}
          onPress={roll}
          activeOpacity={0.85}
          disabled={isRolling}
        >
          <LinearGradient
            colors={[selectedDie.color, `${selectedDie.color}CC`]}
            style={styles.rollBtnInner}
          >
            <Text style={styles.rollBtnText}>
              {isRolling ? '🎲 Rolling...' : `🎲 Roll ${diceCount > 1 ? `${diceCount}×` : ''}${selectedDie.type}${modifier !== 0 ? (modifier > 0 ? `+${modifier}` : modifier) : ''}`}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* History */}
        {history.length > 0 && (
          <>
            <Text style={styles.sectionLabel}>Roll History</Text>
            <View style={styles.historyList}>
              {history.map((r) => (
                <View
                  key={r.id}
                  style={[
                    styles.historyItem,
                    r.isCrit && styles.historyItemCrit,
                    r.isFumble && styles.historyItemFumble,
                  ]}
                >
                  <View style={[styles.historyDieDot, { backgroundColor: r.color }]}>
                    <Text style={styles.historyDieText}>{r.die}</Text>
                  </View>
                  <Text style={styles.historyValue}>
                    {r.value}
                    {r.modifier !== 0 && (
                      <Text style={styles.historyMod}>
                        {r.modifier > 0 ? `+${r.modifier}` : r.modifier}
                      </Text>
                    )}
                  </Text>
                  <Text style={styles.historyTotal}>{r.total}</Text>
                  {r.isCrit && <Badge label="NAT 20!" variant="gold" />}
                  {r.isFumble && <Badge label="NAT 1" variant="violet" />}
                </View>
              ))}
            </View>
          </>
        )}

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.xl,
    color: Colors.lightGold,
    letterSpacing: 2,
    marginBottom: 20,
  },
  dieDisplay: {
    width: 100,
    height: 100,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'rgba(239,221,141,0.4)',
    shadowColor: Colors.lightGold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  dieDisplayIcon: { fontSize: 40, color: Colors.lightGold, lineHeight: 48 },
  dieDisplayType: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.sm,
    color: 'rgba(239,221,141,0.7)',
    letterSpacing: 1,
  },
  resultDisplay: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes['4xl'],
    color: Colors.limeCream,
    letterSpacing: 2,
    lineHeight: 60,
  },
  resultSub: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: 'rgba(244,253,175,0.5)',
    marginTop: 4,
  },
  body: { padding: 20 },
  sectionLabel: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.base,
    color: Colors.midnightViolet,
    marginBottom: 10,
    marginTop: 4,
  },
  diePicker: { gap: 10, paddingBottom: 4, marginBottom: 20 },
  diePickerItem: {
    width: 64,
    height: 64,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  diePickerItemActive: {
    borderColor: Colors.lightGold,
    shadowColor: Colors.lightGold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  diePickerIcon: { fontSize: 22, color: Colors.limeCream },
  diePickerLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: 10,
    color: 'rgba(244,253,175,0.7)',
    marginTop: 2,
  },
  controls: { flexDirection: 'row', gap: 16, marginBottom: 24 },
  controlGroup: { flex: 1 },
  controlLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.sm,
    color: Colors.midnightViolet,
    marginBottom: 8,
  },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.6)',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Colors.lightGold,
    overflow: 'hidden',
  },
  counterBtn: {
    width: 40,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.midnightViolet,
  },
  counterBtnText: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.xl,
    color: Colors.lightGold,
    lineHeight: 28,
  },
  counterValue: {
    flex: 1,
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.lg,
    color: Colors.midnightViolet,
    textAlign: 'center',
  },
  rollBtn: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 28,
    shadowColor: Colors.midnightViolet,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  rollBtnInner: {
    paddingVertical: 18,
    alignItems: 'center',
    borderRadius: 20,
  },
  rollBtnText: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.lg,
    color: Colors.lightGold,
    letterSpacing: 1.5,
  },
  historyList: { gap: 8 },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 12,
    padding: 12,
    gap: 12,
    borderWidth: 1,
    borderColor: 'rgba(239,221,141,0.3)',
  },
  historyItemCrit: {
    backgroundColor: 'rgba(239,221,141,0.2)',
    borderColor: Colors.lightGold,
  },
  historyItemFumble: {
    backgroundColor: 'rgba(139,0,0,0.08)',
    borderColor: 'rgba(139,0,0,0.3)',
  },
  historyDieDot: {
    width: 36,
    height: 36,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyDieText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.xs,
    color: Colors.limeCream,
  },
  historyValue: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.md,
    color: Colors.midnightViolet,
    flex: 1,
  },
  historyMod: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
  },
  historyTotal: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.xl,
    color: Colors.midnightViolet,
    letterSpacing: 1,
    width: 44,
    textAlign: 'right',
  },
});
