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

const DEMO_ENCOUNTERS = [
  {
    id: '1',
    name: 'Goblin Ambush',
    participants: 6,
    status: 'completed' as const,
    round: 4,
  },
  {
    id: '2',
    name: 'Klarg the Bugbear',
    participants: 4,
    status: 'active' as const,
    round: 2,
  },
  {
    id: '3',
    name: 'Undead Crypt',
    participants: 8,
    status: 'setup' as const,
    round: 0,
  },
];

export default function EncounterIndex() {
  const [showNew, setShowNew] = useState(false);
  const [newName, setNewName] = useState('');

  const statusBadge = (status: string) => {
    if (status === 'active') return { label: '⚔️ Active', variant: 'green' as const };
    if (status === 'completed') return { label: '✓ Done', variant: 'slate' as const };
    return { label: 'Setup', variant: 'gold' as const };
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.title}>Encounters</Text>
        <TouchableOpacity style={styles.newBtn} onPress={() => setShowNew(true)}>
          <Text style={styles.newBtnText}>+ New</Text>
        </TouchableOpacity>
      </View>

      {showNew && (
        <Card variant="elevated" style={styles.newCard} padding={16}>
          <Text style={styles.newCardTitle}>New Encounter</Text>
          <TextInput
            style={styles.newInput}
            value={newName}
            onChangeText={setNewName}
            placeholder="Encounter name..."
            placeholderTextColor={Colors.textMuted}
            autoFocus
          />
          <View style={styles.newActions}>
            <TouchableOpacity
              style={styles.cancelBtn}
              onPress={() => {
                setShowNew(false);
                setNewName('');
              }}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.createBtn}
              onPress={() => {
                if (newName.trim()) {
                  router.push(`/(main)/dm/encounter/new` as any);
                  setShowNew(false);
                }
              }}
            >
              <Text style={styles.createText}>Create</Text>
            </TouchableOpacity>
          </View>
        </Card>
      )}

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {DEMO_ENCOUNTERS.map((enc) => {
          const badge = statusBadge(enc.status);
          return (
            <TouchableOpacity
              key={enc.id}
              onPress={() => router.push(`/(main)/dm/encounter/${enc.id}` as any)}
              activeOpacity={0.85}
            >
              <Card variant="elevated" style={styles.encCard} padding={16}>
                <View style={styles.encRow}>
                  <View style={styles.encInfo}>
                    <Text style={styles.encName}>{enc.name}</Text>
                    <Text style={styles.encMeta}>
                      {enc.participants} participants
                      {enc.round > 0 ? `  •  Round ${enc.round}` : ''}
                    </Text>
                  </View>
                  <Badge label={badge.label} variant={badge.variant} />
                </View>
              </Card>
            </TouchableOpacity>
          );
        })}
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
  newCard: { marginHorizontal: 20, marginBottom: 16 },
  newCardTitle: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.md,
    color: Colors.midnightViolet,
    marginBottom: 12,
  },
  newInput: {
    backgroundColor: Colors.limeCream,
    borderWidth: 1.5,
    borderColor: Colors.lightGold,
    borderRadius: 10,
    padding: 12,
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: Colors.midnightViolet,
    marginBottom: 12,
  },
  newActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10 },
  cancelBtn: { paddingHorizontal: 16, paddingVertical: 8 },
  cancelText: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: Colors.textMuted,
  },
  createBtn: {
    backgroundColor: Colors.midnightViolet,
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  createText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.sm,
    color: Colors.lightGold,
  },
  list: { paddingHorizontal: 20 },
  encCard: { marginBottom: 12 },
  encRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  encInfo: { flex: 1, marginRight: 12 },
  encName: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.md,
    color: Colors.midnightViolet,
    marginBottom: 4,
  },
  encMeta: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
  },
});
