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
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../../../constants/Colors';
import { FontFamilies, FontSizes } from '../../../../constants/Fonts';
import { Card } from '../../../../components/ui/Card';
import { Badge } from '../../../../components/ui/Badge';

const DEMO_NOTES = [
  {
    id: '1',
    title: 'Session 12 – The Lost Mine',
    excerpt: 'Party descended into the goblin caves. Klarg was defeated after...',
    updatedAt: '2 hours ago',
    tags: ['session', 'combat'],
  },
  {
    id: '2',
    title: 'NPC – Sildar Hallwinter',
    excerpt: 'Human warrior, member of the Lords Alliance. Captured by goblins...',
    updatedAt: 'Yesterday',
    tags: ['npc'],
  },
  {
    id: '3',
    title: 'World Building – Phandalin',
    excerpt: 'A small frontier town on the Triboar Trail. Population roughly 500...',
    updatedAt: '3 days ago',
    tags: ['lore', 'location'],
  },
];

export default function DMNotesIndex() {
  const [search, setSearch] = useState('');

  const filtered = DEMO_NOTES.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.excerpt.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.title}>Session Notes</Text>
          <Text style={styles.sub}>{DEMO_NOTES.length} notes</Text>
        </View>
        <TouchableOpacity
          style={styles.newBtn}
          onPress={() => router.push('/(main)/dm/notepad/new' as any)}
        >
          <Text style={styles.newBtnText}>+ New</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchWrap}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          value={search}
          onChangeText={setSearch}
          placeholder="Search notes..."
          placeholderTextColor={Colors.textMuted}
        />
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {filtered.map((note) => (
          <TouchableOpacity
            key={note.id}
            onPress={() => router.push(`/(main)/dm/notepad/${note.id}` as any)}
            activeOpacity={0.85}
          >
            <Card variant="elevated" style={styles.noteCard} padding={16}>
              <View style={styles.noteHeader}>
                <Text style={styles.noteTitle} numberOfLines={1}>{note.title}</Text>
                <Text style={styles.noteTime}>{note.updatedAt}</Text>
              </View>
              <Text style={styles.noteExcerpt} numberOfLines={2}>{note.excerpt}</Text>
              <View style={styles.tagRow}>
                {note.tags.map((tag) => (
                  <Badge key={tag} label={tag} variant="green" style={{ marginRight: 6 }} />
                ))}
              </View>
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
  sub: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    marginTop: 2,
  },
  newBtn: {
    backgroundColor: Colors.midnightViolet,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
  },
  newBtnText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.sm,
    color: Colors.lightGold,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderWidth: 1.5,
    borderColor: Colors.lightGold,
    borderRadius: 12,
    paddingHorizontal: 14,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: Colors.midnightViolet,
  },
  list: { paddingHorizontal: 20 },
  noteCard: { marginBottom: 12 },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  noteTitle: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.md,
    color: Colors.midnightViolet,
    flex: 1,
    marginRight: 8,
  },
  noteTime: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.xs,
    color: Colors.textMuted,
  },
  noteExcerpt: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: Colors.text,
    lineHeight: 22,
    marginBottom: 10,
    opacity: 0.75,
  },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap' },
});
