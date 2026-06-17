import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../../../../constants/Colors';
import { FontFamilies, FontSizes } from '../../../../constants/Fonts';
import { Card } from '../../../../components/ui/Card';
import { Badge } from '../../../../components/ui/Badge';

const { width } = Dimensions.get('window');
const MAP_HEIGHT = 280;

type Pin = {
  id: string;
  x: number;
  y: number;
  label: string;
  type: 'location' | 'danger' | 'treasure' | 'npc';
  notes?: string;
};

const DEMO_PINS: Pin[] = [
  { id: '1', x: 0.2, y: 0.3, label: 'Entrance', type: 'location', notes: 'Goblins patrol here' },
  { id: '2', x: 0.55, y: 0.45, label: 'Klarg', type: 'danger', notes: 'Boss encounter' },
  { id: '3', x: 0.8, y: 0.7, label: 'Treasure', type: 'treasure', notes: 'Chest with 750gp' },
  { id: '4', x: 0.35, y: 0.65, label: 'Sildar', type: 'npc', notes: 'Prisoner' },
  { id: '5', x: 0.65, y: 0.2, label: 'Storage', type: 'location' },
];

const PIN_ICONS = { location: '📍', danger: '⚠️', treasure: '💰', npc: '👤' };
const PIN_COLORS = { location: Colors.fern, danger: '#8B0000', treasure: Colors.lightGold, npc: Colors.darkSlateGreen };

export default function MapViewer() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [pins, setPins] = useState<Pin[]>(DEMO_PINS);
  const [selectedPin, setSelectedPin] = useState<Pin | null>(null);
  const [addingPin, setAddingPin] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.toolBar}>
        <Text style={styles.mapName}>Cragmaw Hideout</Text>
        <TouchableOpacity
          style={[styles.addPinBtn, addingPin && styles.addPinBtnActive]}
          onPress={() => setAddingPin(!addingPin)}
        >
          <Text style={styles.addPinText}>{addingPin ? '✕ Cancel' : '+ Pin'}</Text>
        </TouchableOpacity>
      </View>

      {addingPin && (
        <View style={styles.addPinBanner}>
          <Text style={styles.addPinHint}>Tap on the map to place a pin</Text>
        </View>
      )}

      {/* Map canvas */}
      <View style={styles.mapCanvas}>
        <LinearGradient
          colors={[Colors.darkSlateGreen, '#2A3E38', '#1E2E28']}
          style={styles.mapBg}
        >
          {/* Grid overlay */}
          <View style={styles.grid} pointerEvents="none">
            {Array.from({ length: 8 }).map((_, i) => (
              <View key={i} style={[styles.gridLine, { top: (MAP_HEIGHT / 8) * i }]} />
            ))}
            {Array.from({ length: 6 }).map((_, i) => (
              <View key={i} style={[styles.gridLineV, { left: ((width - 32) / 6) * i }]} />
            ))}
          </View>

          {/* Pins */}
          {pins.map((pin) => (
            <TouchableOpacity
              key={pin.id}
              style={[
                styles.pin,
                {
                  left: pin.x * (width - 32) - 16,
                  top: pin.y * MAP_HEIGHT - 16,
                  backgroundColor: PIN_COLORS[pin.type],
                },
                selectedPin?.id === pin.id && styles.pinSelected,
              ]}
              onPress={() => setSelectedPin(selectedPin?.id === pin.id ? null : pin)}
            >
              <Text style={styles.pinIcon}>{PIN_ICONS[pin.type]}</Text>
            </TouchableOpacity>
          ))}
        </LinearGradient>
      </View>

      {/* Pin detail panel */}
      {selectedPin && (
        <Card variant="elevated" style={styles.pinDetail} padding={16}>
          <View style={styles.pinDetailRow}>
            <Text style={styles.pinDetailIcon}>{PIN_ICONS[selectedPin.type]}</Text>
            <View style={styles.pinDetailInfo}>
              <Text style={styles.pinDetailLabel}>{selectedPin.label}</Text>
              <Badge label={selectedPin.type} variant="green" />
            </View>
            <TouchableOpacity onPress={() => setSelectedPin(null)}>
              <Text style={styles.pinDetailClose}>✕</Text>
            </TouchableOpacity>
          </View>
          {selectedPin.notes && (
            <Text style={styles.pinDetailNotes}>{selectedPin.notes}</Text>
          )}
        </Card>
      )}

      {/* Pin legend */}
      <ScrollView style={styles.legend} contentContainerStyle={styles.legendInner}>
        <Text style={styles.legendTitle}>Map Pins</Text>
        {pins.map((pin) => (
          <TouchableOpacity
            key={pin.id}
            style={styles.legendItem}
            onPress={() => setSelectedPin(pin)}
          >
            <Text style={styles.legendIcon}>{PIN_ICONS[pin.type]}</Text>
            <Text style={styles.legendLabel}>{pin.label}</Text>
            {pin.notes && <Text style={styles.legendNotes} numberOfLines={1}>{pin.notes}</Text>}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  toolBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: Colors.midnightViolet,
  },
  mapName: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes.md,
    color: Colors.lightGold,
    letterSpacing: 1,
  },
  addPinBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: 'rgba(239,221,141,0.15)',
    borderWidth: 1,
    borderColor: Colors.lightGold,
  },
  addPinBtnActive: { backgroundColor: Colors.lightGold },
  addPinText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.sm,
    color: Colors.lightGold,
  },
  addPinBanner: {
    backgroundColor: Colors.fern,
    padding: 8,
    alignItems: 'center',
  },
  addPinHint: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: Colors.limeCream,
  },
  mapCanvas: {
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    overflow: 'hidden',
    height: MAP_HEIGHT,
  },
  mapBg: { flex: 1, position: 'relative' },
  grid: { position: 'absolute', width: '100%', height: '100%' },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  gridLineV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  pin: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  pinSelected: {
    borderColor: Colors.lightGold,
    borderWidth: 3,
    transform: [{ scale: 1.2 }],
  },
  pinIcon: { fontSize: 16 },
  pinDetail: {
    marginHorizontal: 16,
    marginTop: 10,
  },
  pinDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  pinDetailIcon: { fontSize: 24 },
  pinDetailInfo: { flex: 1 },
  pinDetailLabel: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.md,
    color: Colors.midnightViolet,
    marginBottom: 4,
  },
  pinDetailClose: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.md,
    color: Colors.textMuted,
    padding: 4,
  },
  pinDetailNotes: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: Colors.text,
    marginTop: 10,
    lineHeight: 22,
    opacity: 0.8,
  },
  legend: { flex: 1, marginTop: 8 },
  legendInner: { paddingHorizontal: 20, paddingBottom: 32 },
  legendTitle: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.base,
    color: Colors.midnightViolet,
    marginBottom: 10,
    marginTop: 4,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(239,221,141,0.2)',
    gap: 10,
  },
  legendIcon: { fontSize: 18 },
  legendLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.base,
    color: Colors.midnightViolet,
    width: 100,
  },
  legendNotes: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    flex: 1,
  },
});
