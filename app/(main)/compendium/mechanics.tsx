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
import { Divider } from '../../../components/ui/Divider';

const TOPICS = [
  {
    id: 'basics',
    icon: '🎲',
    title: 'The Basics',
    tagline: 'How D&D actually works',
    content: `D&D is a game where one player (the Dungeon Master, or DM) describes a world and its challenges. The other players each control a character in that world.

When your character tries to do something uncertain — climbing a wall, lying to a guard, hitting an enemy — you roll a 20-sided die (d20) and add a relevant number. The DM sets a Difficulty Class (DC). Roll equal or higher: you succeed. Roll lower: you fail (or partially succeed).

That's it. The rest are details built on this core.`,
  },
  {
    id: 'ability-scores',
    icon: '💪',
    title: 'Ability Scores',
    tagline: 'Your character\'s six core traits',
    content: `Every character has six ability scores, rated 1–20 (8–18 for most starting characters):

STR (Strength) — Physical power. Melee attacks, lifting, climbing.
DEX (Dexterity) — Agility. Ranged attacks, stealth, dodging.
CON (Constitution) — Toughness. Hit points, endurance.
INT (Intelligence) — Memory, reason. Arcane spells, history.
WIS (Wisdom) — Awareness, intuition. Perception, divine spells.
CHA (Charisma) — Presence, personality. Persuasion, leadership.

Each score generates a Modifier: (score - 10) ÷ 2, rounded down.
Score 10 or 11 → +0. Score 16 → +3. Score 8 → -1.

You add modifiers to almost everything you roll.`,
  },
  {
    id: 'ability-checks',
    icon: '🎯',
    title: 'Ability Checks',
    tagline: 'How to attempt anything',
    content: `When you try something with a chance of failure, the DM calls for an ability check:

1. DM sets a Difficulty Class (DC) — typically 10 (easy), 15 (medium), 20 (hard), or 25 (very hard).
2. You roll a d20.
3. Add the relevant ability modifier.
4. Add your Proficiency Bonus if you're trained in that skill.
5. Meet or beat the DC to succeed.

Common skills by ability:
STR: Athletics
DEX: Acrobatics, Stealth, Sleight of Hand
INT: Arcana, History, Investigation, Nature, Religion
WIS: Animal Handling, Insight, Medicine, Perception, Survival
CHA: Deception, Intimidation, Performance, Persuasion`,
  },
  {
    id: 'combat',
    icon: '⚔️',
    title: 'Combat',
    tagline: 'How fights work',
    content: `Combat is turn-based. Here's how it flows:

SURPRISE — If one side doesn't notice the other, they are surprised and skip their first turn.

INITIATIVE — Everyone rolls d20 + DEX modifier. Highest goes first, then descending order. The DM controls all enemies.

YOUR TURN — You get:
• One Action (attack, cast a spell, dash, help an ally…)
• One Bonus Action (specific class abilities)
• Movement (up to your speed, usually 30ft)
• One free Interaction (open a door, draw a weapon)

ATTACKING — Roll d20 + attack bonus vs target's Armor Class (AC). Beat or tie their AC: you hit. Then roll damage dice + modifier.

CRITICAL HIT — Rolling a natural 20 means you crit! Roll all damage dice twice.

DEATH — At 0 HP you fall unconscious. On each of your turns, roll a d20: 10+ is a success, 9 or lower is a failure. Three successes: you stabilize. Three failures: you die. Other characters can help with a Healer's Kit or healing spell.`,
  },
  {
    id: 'spells',
    icon: '✨',
    title: 'Spellcasting',
    tagline: 'How magic works',
    content: `Magic in D&D uses a slot system. Spells cost spell slots, which are refreshed on a long rest (sleeping).

SPELL LEVELS — Spells range from Cantrips (free, unlimited) up to 9th level (extremely powerful).

SPELL SLOTS — You have a limited number per level. Casting a 3rd level spell uses a 3rd level slot. You can "upcast" — use a higher slot than needed for extra effect.

CONCENTRATION — Many spells require Concentration. You can only concentrate on one spell at a time. Taking damage might break it (CON saving throw).

COMPONENTS — Spells might need:
V (Verbal) — Speaking aloud
S (Somatic) — Hand gestures
M (Material) — A physical component

SAVING THROWS — Some spells target enemies with saving throws. The DC is 8 + your proficiency + your spellcasting modifier. The enemy rolls and tries to beat your DC.`,
  },
  {
    id: 'resting',
    icon: '🌙',
    title: 'Resting',
    tagline: 'How you recover',
    content: `D&D has two types of rest:

SHORT REST (1 hour) — You sit, eat, and recover. Some classes regain spell slots (Warlocks) or use Hit Dice to recover HP. Hit Dice: Roll your class's hit die + CON modifier. Gain that many HP. You get one per level, regain half on a long rest.

LONG REST (8 hours) — A full night's sleep. You recover:
• All HP
• All spell slots
• Half your Hit Dice
• Most class abilities

You can only benefit from one long rest in a 24-hour period.

EXHAUSTION — If you push past safe limits (forced marching, going without sleep), you gain exhaustion levels. Each level imposes penalties; at 6, you die. It takes multiple long rests to remove exhaustion.`,
  },
  {
    id: 'advantage',
    icon: '🎲',
    title: 'Advantage & Disadvantage',
    tagline: 'When luck tilts in your favor (or against)',
    content: `Instead of flat bonuses, D&D uses Advantage and Disadvantage to represent favorable or unfavorable circumstances.

ADVANTAGE — Roll the d20 twice. Keep the HIGHER number. This roughly adds +5 to your average roll.

DISADVANTAGE — Roll the d20 twice. Keep the LOWER number. This roughly subtracts -5.

Multiple sources of advantage don't stack — two sources of advantage is still just "advantage." Same for disadvantage.

If you have BOTH advantage AND disadvantage from different sources, they cancel out and you roll normally.

HOW YOU GET IT:
• Advantage: attacking unseen enemies, using abilities like Reckless Attack, favored terrain, helpful spells.
• Disadvantage: attacking while blinded, prone attackers from range, exhaustion, spell effects.`,
  },
  {
    id: 'conditions',
    icon: '⚠️',
    title: 'Conditions',
    tagline: 'Status effects explained',
    content: `Conditions are status effects that change how a creature acts or what it can do.

BLINDED — Can't see. Attacks against you have advantage; your attacks have disadvantage.

CHARMED — Can't attack the charmer. The charmer has advantage on social checks with you.

FRIGHTENED — Disadvantage on attacks and ability checks while you can see the source of fear. Can't move toward them.

PARALYZED — Can't move or act. Any attack that hits is a critical hit if within 5ft. Auto-fail STR/DEX saves.

POISONED — Disadvantage on attacks and ability checks.

PRONE — Moving costs double speed. Melee attacks against you have advantage. Ranged attacks have disadvantage.

RESTRAINED — Speed becomes 0. Attacks against you have advantage. Your attacks have disadvantage.

STUNNED — Incapacitated, can't move, can only speak falteringly. Auto-fail STR/DEX saves.`,
  },
];

export default function MechanicsScreen() {
  const [selected, setSelected] = useState<string | null>('basics');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.intro}>
          New to D&D? Start here. These concepts cover everything you need to understand how the game works.
        </Text>

        {TOPICS.map((topic) => (
          <TouchableOpacity
            key={topic.id}
            onPress={() => setSelected(selected === topic.id ? null : topic.id)}
            activeOpacity={0.85}
          >
            <Card
              variant={selected === topic.id ? 'dark' : 'default'}
              style={styles.topicCard}
              padding={16}
            >
              <View style={styles.topicHeader}>
                <Text style={styles.topicIcon}>{topic.icon}</Text>
                <View style={styles.topicInfo}>
                  <Text style={[styles.topicTitle, selected === topic.id && styles.topicTitleActive]}>
                    {topic.title}
                  </Text>
                  <Text style={[styles.topicTagline, selected === topic.id && styles.topicTaglineActive]}>
                    {topic.tagline}
                  </Text>
                </View>
                <Text style={[styles.chevron, selected === topic.id && styles.chevronActive]}>
                  {selected === topic.id ? '▲' : '▼'}
                </Text>
              </View>

              {selected === topic.id && (
                <>
                  <Divider color="rgba(244,253,175,0.2)" style={{ marginVertical: 12 }} />
                  <Text style={styles.topicContent}>{topic.content}</Text>
                </>
              )}
            </Card>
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
  topicCard: { marginBottom: 10 },
  topicHeader: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  topicIcon: { fontSize: 28 },
  topicInfo: { flex: 1 },
  topicTitle: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.md,
    color: Colors.midnightViolet,
  },
  topicTitleActive: { color: Colors.lightGold },
  topicTagline: {
    fontFamily: FontFamilies.bodyItalic,
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    marginTop: 2,
  },
  topicTaglineActive: { color: 'rgba(244,253,175,0.65)' },
  chevron: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: Colors.fern,
  },
  chevronActive: { color: Colors.lightGold },
  topicContent: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: 'rgba(244,253,175,0.85)',
    lineHeight: 26,
    marginTop: 4,
  },
});
