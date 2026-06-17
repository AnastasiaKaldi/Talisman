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
import { Badge } from '../../../components/ui/Badge';
import { Divider } from '../../../components/ui/Divider';

const CLASSES = [
  {
    id: 'barbarian',
    name: 'Barbarian',
    icon: '🪓',
    tagline: 'Primal rage and raw strength',
    hitDie: 'd12',
    primaryStat: 'STR',
    difficulty: 'Beginner',
    description:
      'Barbarians channel primal fury in battle. They enter a Rage that gives them extra damage, resistance to physical damage, and incredible resilience. No other class can match their raw toughness.',
    keyAbilities: ['Rage (extra damage + resistance)', 'Reckless Attack (advantage with drawback)', 'Danger Sense', 'Brutal Critical (extra crit dice)'],
    spellcasting: 'None',
    roleInParty: 'Front-line tank and damage dealer',
    flavor: 'You swing first and ask questions never. Your body is your weapon and your armor.',
    color: '#6B1A1A',
  },
  {
    id: 'bard',
    name: 'Bard',
    icon: '🎵',
    tagline: 'Music, magic, and charisma',
    hitDie: 'd8',
    primaryStat: 'CHA',
    difficulty: 'Intermediate',
    description:
      'Bards weave magic through performance. They inspire allies with Bardic Inspiration, cast spells from the widest spell list in the game, and have a skill for every occasion.',
    keyAbilities: ['Bardic Inspiration (bonus dice for allies)', 'Jack of All Trades', 'Expertise (double proficiency)', 'Cutting Words'],
    spellcasting: 'Full caster (CHA)',
    roleInParty: 'Support / face / utility',
    flavor: 'You know a song for every occasion and a word for every problem. Magic is just another art.',
    color: '#5C3317',
  },
  {
    id: 'cleric',
    name: 'Cleric',
    icon: '✝️',
    tagline: 'Divine power and healing',
    hitDie: 'd8',
    primaryStat: 'WIS',
    difficulty: 'Beginner',
    description:
      'Clerics channel the power of their deity. They can heal allies, harm undead, and access powerful domain spells based on their chosen god. Every cleric plays differently depending on their domain.',
    keyAbilities: ['Channel Divinity', 'Turn Undead', 'Divine Domain spells', 'Sacred Flame cantrip'],
    spellcasting: 'Full caster (WIS)',
    roleInParty: 'Healer / support / divine damage',
    flavor: 'Your god speaks through your actions. Every spell is a prayer, every battle a sermon.',
    color: '#2A3A5C',
  },
  {
    id: 'druid',
    name: 'Druid',
    icon: '🌿',
    tagline: 'Nature magic and shapeshifting',
    hitDie: 'd8',
    primaryStat: 'WIS',
    difficulty: 'Advanced',
    description:
      'Druids commune with nature and can transform into animals with Wild Shape. They cast powerful spells controlling weather and terrain, and their versatility makes them one of the strongest classes.',
    keyAbilities: ['Wild Shape (transform into beasts)', 'Nature spells', 'Timeless Body', 'Beast Spells (Circle of the Moon)'],
    spellcasting: 'Full caster (WIS)',
    roleInParty: 'Versatile: healer, damage, control, tank',
    flavor: 'You are the forest given will. Every creature is your kin, every storm your ally.',
    color: '#1A3A1A',
  },
  {
    id: 'fighter',
    name: 'Fighter',
    icon: '🗡️',
    tagline: 'Master of weapons and tactics',
    hitDie: 'd10',
    primaryStat: 'STR or DEX',
    difficulty: 'Beginner',
    description:
      'Fighters are masters of martial combat. They get more attacks than any other class, can use any weapon and armor, and choose a Fighting Style and Martial Archetype to customize their approach.',
    keyAbilities: ['Extra Attack (up to 4 attacks at high levels)', 'Action Surge (double actions)', 'Second Wind (self-heal)', 'Martial Archetypes'],
    spellcasting: 'None (Eldritch Knight subclass has some)',
    roleInParty: 'Frontline damage and survivability',
    flavor: 'Every battle is a puzzle. You\'ve read the manual and you fight smarter, not just harder.',
    color: Colors.darkSlateGreen,
  },
  {
    id: 'monk',
    name: 'Monk',
    icon: '👊',
    tagline: 'Ki energy and martial arts',
    hitDie: 'd8',
    primaryStat: 'DEX + WIS',
    difficulty: 'Intermediate',
    description:
      'Monks harness ki — inner spiritual energy — to perform incredible martial arts. They can stun enemies, deflect arrows, move faster than any class, and eventually become immune to disease and poison.',
    keyAbilities: ['Ki points (fuel special moves)', 'Flurry of Blows', 'Stunning Strike', 'Unarmored Defense (DEX + WIS)'],
    spellcasting: 'None (Way of Four Elements has some)',
    roleInParty: 'Skirmisher / striker / mobility',
    flavor: 'Your body is the weapon, your mind is the forge. Stillness and speed are the same thing.',
    color: '#3A2A10',
  },
  {
    id: 'paladin',
    name: 'Paladin',
    icon: '🛡️',
    tagline: 'Holy warrior with divine oaths',
    hitDie: 'd10',
    primaryStat: 'STR + CHA',
    difficulty: 'Intermediate',
    description:
      'Paladins swear sacred oaths that grant them divine power. They can lay on hands to heal, smite enemies with radiant damage, and are one of the most powerful melee combatants at any level.',
    keyAbilities: ['Divine Smite (use spell slots for burst damage)', 'Lay on Hands (healing pool)', 'Aura of Protection (CHA bonus to all saves)', 'Sacred Weapon'],
    spellcasting: 'Half-caster (CHA)',
    roleInParty: 'Frontline tank, burst damage, party support',
    flavor: 'Your oath is your power. Every vow made, every vow broken — the gods are watching.',
    color: '#3A2A50',
  },
  {
    id: 'ranger',
    name: 'Ranger',
    icon: '🏹',
    tagline: 'Hunter and wilderness expert',
    hitDie: 'd10',
    primaryStat: 'DEX + WIS',
    difficulty: 'Intermediate',
    description:
      'Rangers blend martial skills with nature magic. They choose a Favored Enemy and Natural Explorer terrain, giving them specialized advantages. Hunters and Beast Masters are popular subclasses.',
    keyAbilities: ['Hunter\'s Mark (track and deal extra damage)', 'Natural Explorer (wilderness expertise)', 'Favored Enemy', 'Extra Attack'],
    spellcasting: 'Half-caster (WIS)',
    roleInParty: 'Ranged damage, scout, survivalist',
    flavor: 'The wilderness is your classroom. You read tracks like text and read weather like a map.',
    color: '#1A3A20',
  },
  {
    id: 'rogue',
    name: 'Rogue',
    icon: '🗝️',
    tagline: 'Cunning, stealth, and precision',
    hitDie: 'd8',
    primaryStat: 'DEX',
    difficulty: 'Beginner',
    description:
      'Rogues deal massive burst damage with Sneak Attack, excel at stealth and trickery, and can use Uncanny Dodge to halve damage. They have Expertise in skills, making them the best at what they specialize in.',
    keyAbilities: ['Sneak Attack (bonus damage when you have advantage)', 'Cunning Action (bonus action dash/hide/disengage)', 'Uncanny Dodge', 'Expertise'],
    spellcasting: 'None (Arcane Trickster has some)',
    roleInParty: 'Burst damage, skills, stealth',
    flavor: 'You don\'t just pick locks — you read people, rooms, and situations before anyone notices you\'re there.',
    color: '#2A1A3A',
  },
  {
    id: 'sorcerer',
    name: 'Sorcerer',
    icon: '💫',
    tagline: 'Magic in the blood',
    hitDie: 'd6',
    primaryStat: 'CHA',
    difficulty: 'Intermediate',
    description:
      'Sorcerers are born with innate magical power from their bloodline. They know fewer spells than wizards but can use Metamagic to reshape their spells — casting them silently, at range, or for extra damage.',
    keyAbilities: ['Sorcery Points (fuel Metamagic)', 'Metamagic (modify spells)', 'Font of Magic', 'Wild Magic Surge'],
    spellcasting: 'Full caster (CHA)',
    roleInParty: 'Flexible damage dealer / control',
    flavor: 'Magic isn\'t something you learn. It\'s something you ARE. And sometimes it has opinions of its own.',
    color: '#2A0A4A',
  },
  {
    id: 'warlock',
    name: 'Warlock',
    icon: '👁️',
    tagline: 'Power through a dark pact',
    hitDie: 'd8',
    primaryStat: 'CHA',
    difficulty: 'Intermediate',
    description:
      'Warlocks made a pact with an otherworldly patron for magical power. They have very few spell slots but regain them on short rests. Eldritch Blast is their core cantrip — customized with Invocations.',
    keyAbilities: ['Eldritch Blast (powerful customizable cantrip)', 'Pact Magic (short rest recovery)', 'Invocations (customize abilities)', 'Mystic Arcanum'],
    spellcasting: 'Pact caster (CHA, short rest recharge)',
    roleInParty: 'Damage, utility, roleplay hooks',
    flavor: 'Something gave you power. You still don\'t fully understand the price. Your patron does.',
    color: '#1A0A2A',
  },
  {
    id: 'wizard',
    name: 'Wizard',
    icon: '📚',
    tagline: 'Master of arcane knowledge',
    hitDie: 'd6',
    primaryStat: 'INT',
    difficulty: 'Advanced',
    description:
      'Wizards have access to the largest spell list in D&D and can copy new spells into their spellbook. They can prepare any combination of spells daily, making them the most versatile casters — but fragile in combat.',
    keyAbilities: ['Spellbook (learn and prepare spells)', 'Arcane Recovery', 'Ritual casting', 'Arcane Tradition subclass'],
    spellcasting: 'Full caster (INT)',
    roleInParty: 'Utility, control, burst damage',
    flavor: 'Magic has rules. You\'ve studied all of them. And some you\'ve found ways around.',
    color: '#1A2A4A',
  },
];

const DIFFICULTY_COLORS = {
  Beginner: 'green',
  Intermediate: 'gold',
  Advanced: 'violet',
} as const;

export default function ClassesScreen() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={styles.intro}>
          Your class defines how you fight, cast spells, and interact with the world. Pick one that matches how you want to play.
        </Text>

        {CLASSES.map((cls) => (
          <TouchableOpacity
            key={cls.id}
            onPress={() => setSelected(selected === cls.id ? null : cls.id)}
            activeOpacity={0.85}
          >
            <View style={styles.classCard}>
              <View style={[styles.classAccent, { backgroundColor: cls.color }]} />
              <View style={styles.classContent}>
                <View style={styles.classHeader}>
                  <View style={[styles.classIconWrap, { backgroundColor: cls.color }]}>
                    <Text style={styles.classIcon}>{cls.icon}</Text>
                  </View>
                  <View style={styles.classInfo}>
                    <View style={styles.classTitleRow}>
                      <Text style={styles.className}>{cls.name}</Text>
                      <Badge
                        label={cls.difficulty}
                        variant={DIFFICULTY_COLORS[cls.difficulty as keyof typeof DIFFICULTY_COLORS]}
                      />
                    </View>
                    <Text style={styles.classTagline}>{cls.tagline}</Text>
                    <View style={styles.classMetaRow}>
                      <Text style={styles.classMeta}>Hit Die: {cls.hitDie}</Text>
                      <Text style={styles.classMeta}>  •  </Text>
                      <Text style={styles.classMeta}>{cls.primaryStat}</Text>
                    </View>
                  </View>
                  <Text style={styles.classChevron}>{selected === cls.id ? '▲' : '▼'}</Text>
                </View>

                {selected === cls.id && (
                  <View style={styles.classDetail}>
                    <Text style={styles.classDesc}>{cls.description}</Text>

                    <Divider label="Key Abilities" />
                    {cls.keyAbilities.map((ability) => (
                      <View key={ability} style={styles.abilityRow}>
                        <Text style={styles.abilityBullet}>⚡</Text>
                        <Text style={styles.abilityText}>{ability}</Text>
                      </View>
                    ))}

                    <Divider label="Details" />
                    <View style={styles.detailGrid}>
                      <View style={styles.detailItem}>
                        <Text style={styles.detailLabel}>Spellcasting</Text>
                        <Text style={styles.detailValue}>{cls.spellcasting}</Text>
                      </View>
                      <View style={styles.detailItem}>
                        <Text style={styles.detailLabel}>Role in Party</Text>
                        <Text style={styles.detailValue}>{cls.roleInParty}</Text>
                      </View>
                    </View>

                    <View style={styles.flavorBox}>
                      <Text style={styles.flavorText}>"{cls.flavor}"</Text>
                    </View>
                  </View>
                )}
              </View>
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
  classCard: {
    backgroundColor: '#FFFEF5',
    borderRadius: 16,
    marginBottom: 10,
    flexDirection: 'row',
    shadowColor: Colors.midnightViolet,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    overflow: 'hidden',
  },
  classAccent: { width: 4 },
  classContent: { flex: 1 },
  classHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  classIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  classIcon: { fontSize: 24 },
  classInfo: { flex: 1 },
  classTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 2 },
  className: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.md,
    color: Colors.midnightViolet,
  },
  classTagline: {
    fontFamily: FontFamilies.bodyItalic,
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    marginBottom: 4,
  },
  classMetaRow: { flexDirection: 'row' },
  classMeta: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.xs,
    color: Colors.fern,
    letterSpacing: 0.3,
  },
  classChevron: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: Colors.fern,
  },
  classDetail: {
    paddingHorizontal: 14,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(239,221,141,0.3)',
  },
  classDesc: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: Colors.text,
    lineHeight: 24,
    marginTop: 12,
  },
  abilityRow: { flexDirection: 'row', marginBottom: 5, gap: 8 },
  abilityBullet: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: Colors.fern,
    lineHeight: 22,
  },
  abilityText: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: Colors.text,
    flex: 1,
    lineHeight: 22,
  },
  detailGrid: { gap: 10 },
  detailItem: {},
  detailLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.xs,
    color: Colors.fern,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  detailValue: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: Colors.text,
  },
  flavorBox: {
    backgroundColor: 'rgba(101,116,58,0.1)',
    borderRadius: 10,
    padding: 14,
    marginTop: 14,
    borderLeftWidth: 3,
    borderLeftColor: Colors.fern,
  },
  flavorText: {
    fontFamily: FontFamilies.bodyItalic,
    fontSize: FontSizes.base,
    color: Colors.fern,
    lineHeight: 24,
  },
});
