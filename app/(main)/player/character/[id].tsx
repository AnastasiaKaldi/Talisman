import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../../../constants/Colors';
import { FontFamilies, FontSizes } from '../../../../constants/Fonts';
import { Card } from '../../../../components/ui/Card';
import { Badge } from '../../../../components/ui/Badge';
import { Divider } from '../../../../components/ui/Divider';

const { width } = Dimensions.get('window');

const CHAR_DATA = {
  name: 'Braum',
  race: 'Human',
  background: 'Sailor',
  alignment: 'Neutral Good',
  level: 5,
  experience: 22213,
  nextLevelExp: 46000,
  classes: [
    { name: 'Paladin', level: 2 },
    { name: 'Cleric', level: 3 },
  ],
  languages: 'Common, Dwarven',
  stats: { STR: 16, DEX: 14, CON: 14, INT: 12, WIS: 10, CHA: 8 },
  statBonus: { STR: 5, DEX: 2, CON: 6, INT: 1, WIS: 0, CHA: -1 },
  hp: { current: 36, maximum: 46, temporary: 5 },
  armorClass: 22,
  initiative: 20,
  speed: 44,
  proficiencyBonus: 3,
  passiveWisdom: 0,
  skills: [
    { name: 'Athletics', stat: 'STR', bonus: 8 },
    { name: 'Acrobatics', stat: 'DEX', bonus: 2 },
    { name: 'Sleight of hand', stat: 'DEX', bonus: 5, proficient: true },
    { name: 'Stealth', stat: 'DEX', bonus: 2 },
    { name: 'Investigation', stat: 'INT', bonus: 1 },
    { name: 'History', stat: 'INT', bonus: 4, proficient: true },
    { name: 'Arcana', stat: 'INT', bonus: 1 },
    { name: 'Perception', stat: 'WIS', bonus: 3, proficient: true },
  ],
  weapons: [
    { name: 'Sunlight hammer', stat: 'STR', damage: '1d4+1', acc: '+3' },
    { name: 'Bow', stat: 'DEX', damage: '1d4+3', acc: '+3' },
  ],
  backstory: 'Name is Braum. Was a sailor who shipped cargo around. Sometimes was taking passengers if they were heading to the same destination...',
};

const TABS = ['Stats', 'Skills', 'Weapons', 'Spells', 'Backstory'];

function modStr(n: number) {
  return n >= 0 ? `+${n}` : `${n}`;
}

export default function CharacterSheet() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState('Stats');
  const char = CHAR_DATA;

  const hpPct = char.hp.current / char.hp.maximum;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={[Colors.darkSlateGreen, '#2A3B36']}
        style={styles.header}
      >
        <View style={styles.headerTop}>
          <View style={styles.avatar}>
            <Text style={styles.avatarEmoji}>🧙</Text>
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.charName}>{char.name}</Text>
            <Text style={styles.charMeta}>{char.race}  •  {char.background}</Text>
            <View style={styles.classBadges}>
              {char.classes.map((c) => (
                <Badge key={c.name} label={`${c.name} ${c.level}`} variant="gold" style={{ marginRight: 6 }} />
              ))}
            </View>
          </View>
        </View>

        {/* HP / AC / Initiative row */}
        <View style={styles.statRow}>
          <View style={styles.statBox}>
            <Text style={styles.statBoxValue}>{char.hp.current}</Text>
            <Text style={styles.statBoxLabel}>HP</Text>
          </View>
          <View style={styles.statBoxDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statBoxValue}>{char.armorClass}</Text>
            <Text style={styles.statBoxLabel}>AC</Text>
          </View>
          <View style={styles.statBoxDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statBoxValue}>{char.initiative}</Text>
            <Text style={styles.statBoxLabel}>Initiative</Text>
          </View>
          <View style={styles.statBoxDivider} />
          <View style={styles.statBox}>
            <Text style={styles.statBoxValue}>{char.speed}</Text>
            <Text style={styles.statBoxLabel}>Speed</Text>
          </View>
        </View>

        {/* HP bar */}
        <View style={styles.hpBarWrap}>
          <View style={styles.hpBar}>
            <View
              style={[
                styles.hpFill,
                {
                  width: `${hpPct * 100}%` as any,
                  backgroundColor: hpPct > 0.5 ? Colors.fern : hpPct > 0.25 ? '#B8860B' : Colors.error,
                },
              ]}
            />
          </View>
          <Text style={styles.hpBarLabel}>
            {char.hp.current}/{char.hp.maximum} HP{char.hp.temporary > 0 ? ` + ${char.hp.temporary} temp` : ''}
          </Text>
        </View>

        {/* XP */}
        <View style={styles.xpRow}>
          <Text style={styles.xpLabel}>XP: {char.experience.toLocaleString()} / {char.nextLevelExp.toLocaleString()}</Text>
          <View style={styles.xpBar}>
            <View
              style={[
                styles.xpFill,
                { width: `${(char.experience / char.nextLevelExp) * 100}%` as any },
              ]}
            />
          </View>
          <Badge label={`Level ${char.level}`} variant="gold" />
        </View>
      </LinearGradient>

      {/* Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabs}
        contentContainerStyle={styles.tabsInner}
      >
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Tab content */}
      <ScrollView contentContainerStyle={styles.tabContent} showsVerticalScrollIndicator={false}>
        {activeTab === 'Stats' && (
          <View>
            <View style={styles.statsGrid}>
              {Object.entries(char.stats).map(([stat, value]) => (
                <View key={stat} style={styles.statCell}>
                  <Text style={styles.statName}>{stat}</Text>
                  <Text style={styles.statValue}>{value}</Text>
                  <View style={styles.statBonusBadge}>
                    <Text style={styles.statBonusText}>
                      {modStr(char.statBonus[stat as keyof typeof char.statBonus])}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
            <Divider label="Combat" />
            <View style={styles.combatGrid}>
              <View style={styles.combatItem}>
                <Text style={styles.combatLabel}>Proficiency Bonus</Text>
                <Text style={styles.combatValue}>+{char.proficiencyBonus}</Text>
              </View>
              <View style={styles.combatItem}>
                <Text style={styles.combatLabel}>Passive Wisdom</Text>
                <Text style={styles.combatValue}>{char.passiveWisdom}</Text>
              </View>
              <View style={styles.combatItem}>
                <Text style={styles.combatLabel}>Languages</Text>
                <Text style={styles.combatValue}>{char.languages}</Text>
              </View>
            </View>
          </View>
        )}

        {activeTab === 'Skills' && (
          <View style={styles.skillsList}>
            {char.skills.map((skill) => (
              <View key={skill.name} style={styles.skillRow}>
                <View style={[styles.skillDot, (skill as any).proficient && styles.skillDotProf]} />
                <Text style={styles.skillStat}>{skill.stat}</Text>
                <Text style={styles.skillName}>{skill.name}</Text>
                <Text style={styles.skillBonus}>{modStr(skill.bonus)}</Text>
              </View>
            ))}
          </View>
        )}

        {activeTab === 'Weapons' && (
          <View style={styles.weaponsList}>
            {char.weapons.map((w) => (
              <Card key={w.name} variant="elevated" style={styles.weaponCard} padding={14}>
                <View style={styles.weaponRow}>
                  <Text style={styles.weaponIcon}>⚔️</Text>
                  <View style={styles.weaponInfo}>
                    <Text style={styles.weaponName}>{w.name}</Text>
                    <Text style={styles.weaponStat}>{w.stat}</Text>
                  </View>
                  <View style={styles.weaponStats}>
                    <Text style={styles.weaponDamage}>{w.damage}</Text>
                    <Text style={styles.weaponAcc}>{w.acc}</Text>
                  </View>
                </View>
              </Card>
            ))}
          </View>
        )}

        {activeTab === 'Backstory' && (
          <Card variant="default" padding={20}>
            <Text style={styles.backstoryText}>{char.backstory}</Text>
          </Card>
        )}

        {activeTab === 'Spells' && (
          <Card variant="dark" padding={20}>
            <Text style={styles.spellsPlaceholder}>
              Spell slots and known spells will appear here.{'\n\n'}Configure spells in edit mode.
            </Text>
          </Card>
        )}

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: 20 },
  headerTop: { flexDirection: 'row', gap: 14, marginBottom: 16 },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(244,253,175,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(239,221,141,0.4)',
  },
  avatarEmoji: { fontSize: 36 },
  headerInfo: { flex: 1, justifyContent: 'center' },
  charName: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.xl,
    color: Colors.limeCream,
    letterSpacing: 1,
  },
  charMeta: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: 'rgba(244,253,175,0.65)',
    marginVertical: 4,
  },
  classBadges: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  statRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
  },
  statBox: { flex: 1, alignItems: 'center', paddingVertical: 10 },
  statBoxDivider: { width: 1, backgroundColor: 'rgba(244,253,175,0.15)', marginVertical: 8 },
  statBoxValue: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.xl,
    color: Colors.lightGold,
    letterSpacing: 0.5,
  },
  statBoxLabel: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.xs,
    color: 'rgba(244,253,175,0.5)',
    marginTop: 2,
  },
  hpBarWrap: { marginBottom: 8 },
  hpBar: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 4,
  },
  hpFill: { height: '100%', borderRadius: 4 },
  hpBarLabel: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.xs,
    color: 'rgba(244,253,175,0.6)',
  },
  xpRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  xpLabel: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.xs,
    color: 'rgba(244,253,175,0.5)',
  },
  xpBar: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  xpFill: { height: '100%', backgroundColor: Colors.lightGold, borderRadius: 2 },
  tabs: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(101,116,58,0.3)',
    backgroundColor: '#FFFEF5',
    maxHeight: 48,
  },
  tabsInner: { paddingHorizontal: 16, gap: 4, alignItems: 'center' },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: { borderBottomColor: Colors.midnightViolet },
  tabText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
  },
  tabTextActive: { color: Colors.midnightViolet },
  tabContent: { padding: 20 },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 8,
  },
  statCell: {
    width: (width - 64) / 3,
    backgroundColor: '#FFFEF5',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.lightGold,
    shadowColor: Colors.midnightViolet,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  statName: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.xs,
    color: Colors.fern,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  statValue: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes['2xl'],
    color: Colors.midnightViolet,
    lineHeight: 40,
  },
  statBonusBadge: {
    backgroundColor: Colors.midnightViolet,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  statBonusText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.xs,
    color: Colors.lightGold,
  },
  combatGrid: { gap: 8 },
  combatItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(239,221,141,0.2)',
  },
  combatLabel: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: Colors.textMuted,
  },
  combatValue: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.base,
    color: Colors.midnightViolet,
  },
  skillsList: { gap: 2 },
  skillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(239,221,141,0.15)',
    gap: 8,
  },
  skillDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 1.5,
    borderColor: Colors.fern,
  },
  skillDotProf: { backgroundColor: Colors.fern },
  skillStat: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.xs,
    color: Colors.fern,
    width: 32,
    letterSpacing: 0.5,
  },
  skillName: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: Colors.text,
    flex: 1,
  },
  skillBonus: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.base,
    color: Colors.midnightViolet,
    width: 32,
    textAlign: 'right',
  },
  weaponsList: { gap: 10 },
  weaponCard: {},
  weaponRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  weaponIcon: { fontSize: 24 },
  weaponInfo: { flex: 1 },
  weaponName: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.base,
    color: Colors.midnightViolet,
  },
  weaponStat: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
    marginTop: 2,
  },
  weaponStats: { alignItems: 'flex-end' },
  weaponDamage: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.base,
    color: Colors.midnightViolet,
  },
  weaponAcc: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.xs,
    color: Colors.fern,
  },
  backstoryText: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.md,
    color: Colors.text,
    lineHeight: 28,
  },
  spellsPlaceholder: {
    fontFamily: FontFamilies.subtitleItalic,
    fontSize: FontSizes.base,
    color: 'rgba(244,253,175,0.6)',
    textAlign: 'center',
    lineHeight: 28,
  },
});
