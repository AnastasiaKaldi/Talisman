import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../../constants/Colors';
import { FontFamilies, FontSizes } from '../../../constants/Fonts';
import { Card } from '../../../components/ui/Card';
import { Badge } from '../../../components/ui/Badge';
import { Divider } from '../../../components/ui/Divider';

const LORE_TOPICS = [
  {
    id: 'forgotten-realms',
    icon: '🌍',
    title: 'The Forgotten Realms',
    category: 'Setting',
    tagline: 'The most popular D&D world',
    content: `The Forgotten Realms is the default setting for most official D&D adventures. It is a vast, detailed world on the planet Toril — a world of ancient empires, terrible monsters, and extraordinary magic.

THE SWORD COAST — The most-played region. A western coastline of city-states and wilderness. Major cities include Waterdeep (a massive cosmopolitan city), Neverwinter, and Baldur's Gate.

HISTORY — The Realms has over 1,000 years of written history, with multiple world-ending crises called "sundering" events that reshaped magic and the gods.

THE UNDERDARK — A vast network of subterranean caves stretching across the entire continent. Home to Drow, Mindflayers, Duergar, and other dangerous civilizations.

THE WEAVE — Magic in the Realms is channeled through a magical fabric called the Weave, maintained by the goddess Mystra. When the Weave is damaged, magic becomes wild and unpredictable.`,
  },
  {
    id: 'pantheon',
    icon: '⚡',
    title: 'Gods & Pantheon',
    category: 'Religion',
    tagline: 'The deities who shape the world',
    content: `D&D gods are real — clerics and paladins draw power directly from them. Gods grant domains of power and expect their followers to uphold their ideals.

GOOD GODS:
• Bahamut — Platinum Dragon god of justice and nobility (Lawful Good)
• Tyr — God of justice, law, and order. Depicted blind.
• Eldath — Goddess of peace, pools, and stillness.
• Selûne — Goddess of the moon. Opposes Shar.

NEUTRAL GODS:
• Mystra — Goddess of magic. Maintains the Weave.
• Oghma — God of knowledge, inspiration, and invention.
• Silvanus — God of wild nature and druids.

DARK GODS:
• Bane — God of tyranny, fear, and hatred. Major villain deity.
• Shar — Goddess of darkness, loss, and secrets. Opposes Selûne.
• Cyric — God of lies, murder, and madness.
• Orcus — Demon Prince of Undeath.

Most characters choose a patron deity matching their alignment and backstory.`,
  },
  {
    id: 'factions',
    icon: '🏛️',
    title: 'Factions & Organizations',
    category: 'Politics',
    tagline: 'Powers that shape the world',
    content: `The Realms is shaped by powerful organizations that adventurers can join, oppose, or navigate around.

THE HARPERS — Covert network of bards and mages. Work against tyranny, protect the powerless, and preserve history. Neutral Good.

THE LORDS' ALLIANCE — Coalition of city-state rulers protecting their own power and stability. Mostly Lawful Good but politically motivated.

THE EMERALD ENCLAVE — Druids and rangers who maintain balance between civilization and nature. Will go to extremes to protect the natural order.

THE ORDER OF THE GAUNTLET — Holy warriors (paladins, clerics, monks) who proactively hunt evil. Lawful Good, aggressive in pursuing monsters.

THE ZHENTARIM — Criminal network that wants wealth and power through trade and intimidation. "Neutral Evil but pragmatic." They'll work with anyone for the right price.

THE CULT OF THE DRAGON — Worshippers of the dragon god Tiamat. Seek to bring her into the mortal world. Major antagonist faction.`,
  },
  {
    id: 'planes',
    icon: '🌌',
    title: 'The Planes of Existence',
    category: 'Cosmology',
    tagline: 'Worlds beyond the world',
    content: `D&D's cosmology contains multiple planes of existence, each with different physical and magical rules.

THE MATERIAL PLANE — The "real" world where most adventures take place.

THE FEYWILD — A mirror world of raw magic and emotion, home to fey creatures, archfey, and impossible beauty. Time flows strangely here.

THE SHADOWFELL — A dark mirror of the material world. Gloomy, melancholy, and home to undead. The Raven Queen rules here.

THE ASTRAL SEA — Silvery void between planes, home to githyanki and dead gods drifting in the void.

OUTER PLANES (aligned with alignments):
• Mount Celestia — Lawful Good paradise of angels.
• Mechanus — Lawful Neutral plane of order, gears, and clockwork.
• The Nine Hells — Lawful Evil home of devils (Asmodeus rules).
• The Abyss — Chaotic Evil home of demons, infinite layers of horror.
• Elysium — Chaotic Good plane of pure freedom and joy.

THE ETHEREAL PLANE — Borders the material plane. Ghosts inhabit the Ethereal. The Border Ethereal lets you pass through walls.`,
  },
  {
    id: 'monsters',
    icon: '👾',
    title: 'Notable Monster Factions',
    category: 'Monsters',
    tagline: 'Creatures with culture and history',
    content: `Many D&D monsters have their own civilizations, goals, and motivations — not just mindless evil.

DRAGONS — Intelligent apex predators who hoard treasure and live for centuries. Divided by color: red (fire, greedy), blue (lightning, vain), black (acid, cruel), white (cold, savage), green (poison, cunning). Metallic dragons (gold, silver, bronze) are generally good-aligned.

MIND FLAYERS (ILLITHIDS) — Psychic squid-faced creatures from the Far Realm. Once ruled an empire spanning worlds. Eat brains to survive. Use enslaved creatures called thralls. Incredibly dangerous.

DROW — Dark elves who fled underground after a war with surface elves. Worship the spider goddess Lolth. Their society is ruled by noble houses led by powerful priestesses.

UNDEAD — Skeletons and zombies are the common foot soldiers of necromancers. Vampires are intelligent predators with vast power. Liches are wizards who achieved undeath through dark ritual to continue their research.

DEMONS & DEVILS — Devils (lawful evil, Nine Hells) are organized, make contracts, and recruit souls. Demons (chaotic evil, The Abyss) are pure destruction. The Blood War between them has raged for millennia.`,
  },
  {
    id: 'history',
    icon: '📜',
    title: 'Ages of the World',
    category: 'History',
    tagline: 'The major eras of Faerûn',
    content: `The Forgotten Realms has a rich and catastrophic history shaped by magical disasters and divine conflicts.

THE DAWN AGE — Dragons and giants ruled. Gods walked the earth. The Elves emerged and built their first empires.

THE AGE OF ELVES (CROWN WARS) — Elven kingdoms warred so brutally that magic went wild. Some elves were cast into the Underdark — becoming the first Drow.

THE AGE OF HUMANITY — Human kingdoms rose: Netheril (arcanists who created floating cities), Imaskar, Jhaamdath. Netheril fell when their greatest wizard tried to steal the goddess of magic's power.

THE TIME OF TROUBLES (1358 DR) — The gods were stripped of their power and forced to walk the earth as mortals. Many died. Magic went wild. Entire faiths shifted. Several deities ascended in this period.

THE SPELLPLAGUE (1385 DR) — Mystra was murdered. The Weave collapsed. Magic became unstable for over a century. Entire regions were destroyed or transformed.

THE SECOND SUNDERING (1482–1487 DR) — The Spellplague era ended. The Weave was restored. The world was reshaped. This is the current era of 5th Edition D&D.`,
  },
];

const CATEGORY_COLORS = {
  Setting: 'slate',
  Religion: 'violet',
  Politics: 'gold',
  Cosmology: 'green',
  Monsters: 'violet',
  History: 'green',
} as const;

export default function LoreScreen() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={[Colors.midnightViolet, '#2A1030']}
          style={styles.heroBanner}
        >
          <Text style={styles.heroRune}>✦  ✦  ✦</Text>
          <Text style={styles.heroTitle}>Lore & World</Text>
          <Text style={styles.heroSub}>
            The history, gods, and mysteries of Faerûn
          </Text>
        </LinearGradient>

        {LORE_TOPICS.map((topic) => (
          <TouchableOpacity
            key={topic.id}
            onPress={() => setSelected(selected === topic.id ? null : topic.id)}
            activeOpacity={0.85}
          >
            <View style={styles.topicCard}>
              <View style={styles.topicHeader}>
                <Text style={styles.topicIcon}>{topic.icon}</Text>
                <View style={styles.topicInfo}>
                  <View style={styles.topicTitleRow}>
                    <Text style={styles.topicTitle}>{topic.title}</Text>
                    <Badge
                      label={topic.category}
                      variant={CATEGORY_COLORS[topic.category as keyof typeof CATEGORY_COLORS] ?? 'gold'}
                    />
                  </View>
                  <Text style={styles.topicTagline}>{topic.tagline}</Text>
                </View>
                <Text style={styles.chevron}>{selected === topic.id ? '▲' : '▼'}</Text>
              </View>

              {selected === topic.id && (
                <View style={styles.topicDetail}>
                  <Divider color={Colors.lightGold} style={{ marginVertical: 12 }} />
                  <Text style={styles.topicContent}>{topic.content}</Text>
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
  scroll: { paddingBottom: 32 },
  heroBanner: {
    margin: 20,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  heroRune: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.sm,
    color: Colors.lightGold,
    letterSpacing: 8,
    marginBottom: 8,
    opacity: 0.7,
  },
  heroTitle: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.xl,
    color: Colors.lightGold,
    letterSpacing: 2,
    marginBottom: 8,
  },
  heroSub: {
    fontFamily: FontFamilies.subtitleItalic,
    fontSize: FontSizes.base,
    color: 'rgba(244,253,175,0.7)',
    textAlign: 'center',
  },
  topicCard: {
    backgroundColor: '#FFFEF5',
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(239,221,141,0.4)',
    shadowColor: Colors.midnightViolet,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    overflow: 'hidden',
  },
  topicHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  topicIcon: { fontSize: 28 },
  topicInfo: { flex: 1 },
  topicTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
    marginBottom: 2,
  },
  topicTitle: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.md,
    color: Colors.midnightViolet,
  },
  topicTagline: {
    fontFamily: FontFamilies.bodyItalic,
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
  },
  chevron: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: Colors.fern,
  },
  topicDetail: { paddingHorizontal: 16, paddingBottom: 16 },
  topicContent: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: Colors.text,
    lineHeight: 26,
  },
});
