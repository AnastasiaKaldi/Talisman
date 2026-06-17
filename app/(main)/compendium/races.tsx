import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../../constants/Colors';
import { FontFamilies, FontSizes } from '../../../constants/Fonts';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Divider } from '../../../components/ui/Divider';

const RACES = [
  {
    id: 'human',
    name: 'Human',
    icon: '🧑',
    tagline: 'Versatile and ambitious',
    description:
      'Humans are the most widespread race in D&D. They\'re known for their adaptability and drive. Unlike other races, humans receive a +1 bonus to ALL six ability scores, making them excellent at any class.',
    traits: ['+1 to all ability scores', 'Extra language', 'Extra feat (Variant)', 'No darkvision'],
    goodFor: ['Any class', 'First-time players'],
    lore: 'Humans are short-lived compared to elves and dwarves, but this drives them to achieve greatness quickly. Their societies are the most varied — from brutal warlords to peaceful scholars.',
    color: Colors.darkSlateGreen,
  },
  {
    id: 'elf',
    name: 'Elf',
    icon: '🧝',
    tagline: 'Graceful and ancient',
    description:
      'Elves are long-lived (up to 750 years) and deeply connected to magic and nature. They move gracefully, see in the dark, and are resistant to being charmed or put to sleep.',
    traits: ['+2 DEX', 'Darkvision 60ft', 'Fey Ancestry (sleep immunity)', 'Trance instead of sleep', '+1 INT (High Elf) or +1 WIS (Wood Elf)'],
    goodFor: ['Ranger', 'Rogue', 'Wizard', 'Druid'],
    lore: 'Elves were among the first to witness the gods walking the land. They carry memories spanning centuries, and view time very differently from shorter-lived races.',
    color: '#1A3A2A',
  },
  {
    id: 'dwarf',
    name: 'Dwarf',
    icon: '⛏️',
    tagline: 'Tough and unyielding',
    description:
      'Dwarves are stocky, durable, and slow to trust but fiercely loyal. They are resistant to poison, have darkvision, and can sense stonework instinctively.',
    traits: ['+2 CON', 'Darkvision 60ft', 'Poison resistance', 'Stonecunning', '+2 STR (Mountain) or +1 WIS (Hill)'],
    goodFor: ['Fighter', 'Paladin', 'Cleric', 'Barbarian'],
    lore: 'Dwarves believe they were carved from stone by their god Moradin. Their mountain fortresses are architectural marvels, and their grudges last for generations.',
    color: '#3A2A10',
  },
  {
    id: 'halfling',
    name: 'Halfling',
    icon: '🍃',
    tagline: 'Lucky and nimble',
    description:
      'Halflings are small (about 3 feet tall), cheerful, and surprisingly lucky. When they roll a 1 on any die, they get to reroll it. They\'re harder to notice and resist fear easily.',
    traits: ['+2 DEX', 'Lucky (reroll 1s)', 'Brave (advantage vs fear)', 'Nimble (move through bigger creatures)', '+1 CON (Stout) or +1 CHA (Lightfoot)'],
    goodFor: ['Rogue', 'Ranger', 'Bard'],
    lore: 'Halflings live in cozy burrows and shires, valuing comfort and community. But many are seized by wanderlust, discovering they have remarkable talent for adventure.',
    color: '#2A3A1A',
  },
  {
    id: 'gnome',
    name: 'Gnome',
    icon: '🔮',
    tagline: 'Curious and inventive',
    description:
      'Gnomes are small, energetic, and brilliantly intelligent. They have advantage against magic in their mind (illusions, charms) and live for over 350 years.',
    traits: ['+2 INT', 'Gnome Cunning (advantage vs mental magic)', 'Darkvision', '+1 CON (Rock) or +1 DEX (Forest)'],
    goodFor: ['Wizard', 'Artificer', 'Bard'],
    lore: 'Gnomes are fascinated by everything — tinker gnomes build clockwork contraptions, forest gnomes commune with small animals, and deep gnomes brave the Underdark.',
    color: '#3A1A3A',
  },
  {
    id: 'tiefling',
    name: 'Tiefling',
    icon: '😈',
    tagline: 'Touched by infernal magic',
    description:
      'Tieflings descend from humans who made pacts with devils. They have horns, tails, and dark skin tones. They can cast spells innately and resist fire damage.',
    traits: ['+1 INT, +2 CHA', 'Darkvision 60ft', 'Fire resistance', 'Hellish Rebuke (innate spell)', 'Darkness (innate spell)'],
    goodFor: ['Warlock', 'Sorcerer', 'Bard', 'Paladin'],
    lore: 'Tieflings are often distrusted due to their infernal heritage, even if they\'ve never done anything wrong. Many become either champions of justice or villains — rarely anything in between.',
    color: '#3A0A0A',
  },
  {
    id: 'dragonborn',
    name: 'Dragonborn',
    icon: '🐉',
    tagline: 'Draconic heritage, fearsome power',
    description:
      'Dragonborn are humanoids with draconic ancestry. They can breathe a type of energy (fire, cold, lightning, etc.) and are resistant to that same damage type.',
    traits: ['+2 STR, +1 CHA', 'Breath weapon (damage type varies by ancestry)', 'Damage resistance (matching ancestry)', 'Draconic ancestry determines element'],
    goodFor: ['Paladin', 'Fighter', 'Sorcerer', 'Barbarian'],
    lore: 'Dragonborn were created when dragons and humans intermingled in ancient times. They revere clan above all else, and an oath made by a dragonborn is considered unbreakable.',
    color: '#3A1A00',
  },
  {
    id: 'half-orc',
    name: 'Half-Orc',
    icon: '💪',
    tagline: 'Savage strength, fierce spirit',
    description:
      'Half-orcs combine human resilience with orcish power. When they\'d be reduced to 0 HP, they drop to 1 instead. They also deal extra damage on critical hits.',
    traits: ['+2 STR, +1 CON', 'Darkvision', 'Relentless Endurance (1 HP instead of 0, once/rest)', 'Savage Attacks (extra crit damage)', 'Menacing skill'],
    goodFor: ['Barbarian', 'Fighter', 'Paladin'],
    lore: 'Half-orcs often find themselves caught between two worlds — not fully accepted by either humans or orcs. Many become warriors, where their strength is respected above lineage.',
    color: '#1A2A1A',
  },
  {
    id: 'half-elf',
    name: 'Half-Elf',
    icon: '🌿',
    tagline: 'Social and adaptable',
    description:
      'Half-elves inherit charisma from both their human drive and elven grace. They get +2 CHA, darkvision, and can distribute +1 to two different stats of their choice.',
    traits: ['+2 CHA, +1 to two other stats', 'Darkvision', 'Fey Ancestry (sleep immunity)', 'Skill Versatility (2 extra skills)'],
    goodFor: ['Bard', 'Warlock', 'Paladin', 'Sorcerer'],
    lore: 'Half-elves exist in two worlds but belong fully to neither. This often makes them exceptional diplomats, wanderers, and leaders — people who understand many perspectives.',
    color: '#2A3A2A',
  },
];

export default function RacesScreen() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.intro}>
          Your race shapes your character's natural abilities, appearance, and place in the world. Choose what feels right for your story.
        </Text>

        {RACES.map((race) => (
          <TouchableOpacity
            key={race.id}
            onPress={() => setSelected(selected === race.id ? null : race.id)}
            activeOpacity={0.85}
          >
            <View style={[styles.raceCard, { borderLeftColor: Colors.lightGold }]}>
              <View style={styles.raceHeader}>
                <View style={[styles.raceIconWrap, { backgroundColor: race.color }]}>
                  <Text style={styles.raceIcon}>{race.icon}</Text>
                </View>
                <View style={styles.raceInfo}>
                  <Text style={styles.raceName}>{race.name}</Text>
                  <Text style={styles.raceTagline}>{race.tagline}</Text>
                </View>
                <Text style={styles.raceChevron}>
                  {selected === race.id ? '▲' : '▼'}
                </Text>
              </View>

              {selected === race.id && (
                <View style={styles.raceDetail}>
                  <Text style={styles.raceDesc}>{race.description}</Text>

                  <Divider label="Racial Traits" />
                  {race.traits.map((trait) => (
                    <View key={trait} style={styles.traitRow}>
                      <Text style={styles.traitBullet}>✦</Text>
                      <Text style={styles.traitText}>{trait}</Text>
                    </View>
                  ))}

                  <Divider label="Best For" />
                  <View style={styles.goodForRow}>
                    {race.goodFor.map((c) => (
                      <Badge key={c} label={c} variant="green" style={{ marginRight: 6, marginBottom: 4 }} />
                    ))}
                  </View>

                  <Divider label="Lore" />
                  <Text style={styles.raceLore}>{race.lore}</Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scroll: { padding: 20 },
  intro: {
    fontFamily: FontFamilies.subtitleItalic,
    fontSize: FontSizes.base,
    color: Colors.textMuted,
    lineHeight: 24,
    marginBottom: 20,
    textAlign: 'center',
  },
  raceCard: {
    backgroundColor: '#FFFEF5',
    borderRadius: 16,
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: Colors.lightGold,
    shadowColor: Colors.midnightViolet,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    overflow: 'hidden',
  },
  raceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  raceIconWrap: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  raceIcon: { fontSize: 26 },
  raceInfo: { flex: 1 },
  raceName: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.md,
    color: Colors.midnightViolet,
  },
  raceTagline: {
    fontFamily: FontFamilies.bodyItalic,
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    marginTop: 2,
  },
  raceChevron: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: Colors.fern,
  },
  raceDetail: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(239,221,141,0.3)',
  },
  raceDesc: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: Colors.text,
    lineHeight: 24,
    marginTop: 12,
  },
  traitRow: { flexDirection: 'row', marginBottom: 5, gap: 8 },
  traitBullet: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: Colors.lightGold,
    lineHeight: 22,
  },
  traitText: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: Colors.text,
    flex: 1,
    lineHeight: 22,
  },
  goodForRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 },
  raceLore: {
    fontFamily: FontFamilies.bodyItalic,
    fontSize: FontSizes.base,
    color: Colors.textMuted,
    lineHeight: 24,
    marginTop: 4,
  },
});
