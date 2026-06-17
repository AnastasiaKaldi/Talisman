import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../../../constants/Colors';
import { FontFamilies, FontSizes } from '../../../../constants/Fonts';
import { Card } from '../../../../components/ui/Card';
import { Button } from '../../../../components/ui/Button';

const DEMO_MAPS = [
  { id: '1', name: 'Cragmaw Hideout', pins: 5, desc: 'Goblin cave network' },
  { id: '2', name: 'Phandalin Town', pins: 12, desc: 'Frontier town map' },
  { id: '3', name: 'Wave Echo Cave', pins: 3, desc: 'Ancient dwarven mine' },
];

export default function MapsIndex() {
  const [showNew, setShowNew] = useState(false);
  const [newName, setNewName] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.title}>Maps</Text>
        <TouchableOpacity style={styles.newBtn} onPress={() => setShowNew(true)}>
          <Text style={styles.newBtnText}>+ New</Text>
        </TouchableOpacity>
      </View>

      {showNew && (
        <Card variant="elevated" style={styles.newCard} padding={16}>
          <Text style={styles.newCardTitle}>New Map</Text>
          <TextInput
            style={styles.newInput}
            value={newName}
            onChangeText={setNewName}
            placeholder="Map name..."
            placeholderTextColor={Colors.textMuted}
            autoFocus
          />
          <View style={styles.newActions}>
            <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowNew(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.createBtn}
              onPress={() => {
                if (newName.trim()) {
                  router.push('/(main)/dm/maps/new' as any);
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
        {DEMO_MAPS.map((map) => (
          <TouchableOpacity
            key={map.id}
            onPress={() => router.push(`/(main)/dm/maps/${map.id}` as any)}
            activeOpacity={0.85}
          >
            <Card variant="elevated" style={styles.mapCard} padding={0}>
              {/* Placeholder map thumbnail */}
              <View style={styles.mapThumb}>
                <Text style={styles.mapThumbIcon}>🗺️</Text>
              </View>
              <View style={styles.mapInfo}>
                <Text style={styles.mapName}>{map.name}</Text>
                <Text style={styles.mapDesc}>{map.desc}</Text>
                <Text style={styles.mapMeta}>📍 {map.pins} pins</Text>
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
  mapCard: { marginBottom: 14, overflow: 'hidden' },
  mapThumb: {
    height: 140,
    backgroundColor: Colors.darkSlateGreen,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  mapThumbIcon: { fontSize: 56, opacity: 0.6 },
  mapInfo: { padding: 16 },
  mapName: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.md,
    color: Colors.midnightViolet,
    marginBottom: 4,
  },
  mapDesc: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    marginBottom: 8,
  },
  mapMeta: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.xs,
    color: Colors.fern,
    letterSpacing: 0.5,
  },
});
