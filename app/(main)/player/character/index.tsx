import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../../../constants/Colors';
import { FontFamilies, FontSizes } from '../../../../constants/Fonts';
import { Card } from '../../../../components/ui/Card';
import { Badge } from '../../../../components/ui/Badge';

const DEMO_CHARACTERS = [
  {
    id: '1',
    name: 'Braum',
    race: 'Human',
    classes: [{ name: 'Inventor', level: 5 }],
    level: 5,
    hp: { current: 36, maximum: 46 },
    alignment: 'Neutral Good',
    background: 'Sailor',
    avatarEmoji: '🧙',
    alive: true,
  },
  {
    id: '2',
    name: 'Lyra Swiftarrow',
    race: 'Elf',
    classes: [{ name: 'Ranger', level: 4 }],
    level: 4,
    hp: { current: 32, maximum: 32 },
    alignment: 'Chaotic Good',
    background: 'Outlander',
    avatarEmoji: '🏹',
    alive: true,
  },
];

export default function CharacterIndex() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.title}>My Characters</Text>
        <TouchableOpacity
          style={styles.newBtn}
          onPress={() => router.push('/(main)/player/character/new' as any)}
        >
          <Text style={styles.newBtnText}>+ New</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {DEMO_CHARACTERS.map((char) => {
          const hpPct = char.hp.current / char.hp.maximum;
          const hpColor = hpPct > 0.5 ? Colors.fern : hpPct > 0.25 ? '#B8860B' : Colors.error;

          return (
            <TouchableOpacity
              key={char.id}
              onPress={() => router.push(`/(main)/player/character/${char.id}` as any)}
              activeOpacity={0.85}
            >
              <View style={styles.charCard}>
                <LinearGradient
                  colors={[Colors.darkSlateGreen, '#2A3B36']}
                  style={styles.charCardGradient}
                >
                  <View style={styles.charAvatar}>
                    <Text style={styles.charAvatarEmoji}>{char.avatarEmoji}</Text>
                  </View>
                  <View style={styles.charInfo}>
                    <Text style={styles.charName}>{char.name}</Text>
                    <Text style={styles.charMeta}>
                      {char.race}  •  {char.classes.map((c) => `${c.name} ${c.level}`).join(', ')}
                    </Text>
                    <View style={styles.charBadges}>
                      <Badge label={`Level ${char.level}`} variant="gold" />
                      <Badge label={char.alignment} variant="green" style={{ marginLeft: 6 }} />
                    </View>
                    <View style={styles.hpRow}>
                      <View style={styles.hpBar}>
                        <View
                          style={[
                            styles.hpFill,
                            { width: `${hpPct * 100}%` as any, backgroundColor: hpColor },
                          ]}
                        />
                      </View>
                      <Text style={styles.hpText}>
                        {char.hp.current}/{char.hp.maximum} HP
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.charArrow}>›</Text>
                </LinearGradient>
              </View>
            </TouchableOpacity>
          );
        })}

        {/* Create new character prompt */}
        <TouchableOpacity
          onPress={() => router.push('/(main)/player/character/new' as any)}
          activeOpacity={0.85}
        >
          <View style={styles.newCharCard}>
            <Text style={styles.newCharIcon}>+</Text>
            <Text style={styles.newCharText}>Create New Character</Text>
          </View>
        </TouchableOpacity>

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.xl,
    color: Colors.midnightViolet,
    letterSpacing: 1,
  },
  newBtn: {
    backgroundColor: Colors.darkSlateGreen,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
  },
  newBtnText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.sm,
    color: Colors.limeCream,
  },
  list: { paddingHorizontal: 20 },
  charCard: {
    borderRadius: 18,
    overflow: 'hidden',
    marginBottom: 14,
    shadowColor: Colors.midnightViolet,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  charCardGradient: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  charAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(244,253,175,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(239,221,141,0.3)',
  },
  charAvatarEmoji: { fontSize: 30 },
  charInfo: { flex: 1 },
  charName: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.lg,
    color: Colors.limeCream,
    marginBottom: 3,
  },
  charMeta: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: 'rgba(244,253,175,0.65)',
    marginBottom: 8,
  },
  charBadges: { flexDirection: 'row', marginBottom: 8 },
  hpRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  hpBar: {
    flex: 1,
    height: 5,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  hpFill: { height: '100%', borderRadius: 3 },
  hpText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.xs,
    color: 'rgba(244,253,175,0.65)',
  },
  charArrow: {
    fontFamily: FontFamilies.title,
    fontSize: 28,
    color: Colors.lightGold,
    opacity: 0.6,
  },
  newCharCard: {
    borderRadius: 18,
    borderWidth: 2,
    borderColor: Colors.darkSlateGreen,
    borderStyle: 'dashed',
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  newCharIcon: {
    fontFamily: FontFamilies.title,
    fontSize: 32,
    color: Colors.darkSlateGreen,
    lineHeight: 38,
  },
  newCharText: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.base,
    color: Colors.darkSlateGreen,
    marginTop: 4,
  },
});
