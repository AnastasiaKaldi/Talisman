import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, router } from 'expo-router';
import { Colors } from '../../../../constants/Colors';
import { FontFamilies, FontSizes } from '../../../../constants/Fonts';

const TOOLBAR_ACTIONS = [
  { icon: 'B', action: 'bold', style: { fontWeight: 'bold' as const } },
  { icon: 'I', action: 'italic', style: { fontStyle: 'italic' as const } },
  { icon: 'U', action: 'underline', style: { textDecorationLine: 'underline' as const } },
  { icon: 'H1', action: 'h1', style: {} },
  { icon: 'H2', action: 'h2', style: {} },
  { icon: '—', action: 'divider', style: {} },
  { icon: '🖼', action: 'image', style: {} },
];

const TEXT_COLORS = [
  Colors.midnightViolet,
  Colors.fern,
  '#8B0000',
  '#004080',
  '#6B4C11',
];

const HIGHLIGHT_COLORS = [
  'transparent',
  'rgba(239,221,141,0.4)',
  'rgba(101,116,58,0.25)',
  'rgba(33,1,36,0.12)',
  'rgba(255,100,100,0.2)',
];

export default function NoteEditor() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const isNew = id === 'new';

  const [title, setTitle] = useState(isNew ? '' : 'Session 12 – The Lost Mine');
  const [content, setContent] = useState(
    isNew
      ? ''
      : 'Party descended into the goblin caves. Klarg was defeated after a fierce battle.\n\nKey events:\n• Found the stolen supplies\n• Sildar Hallwinter rescued\n• Map to Wave Echo Cave recovered\n\nNext session: Travel to Phandalin.'
  );
  const [activeTextColor, setActiveTextColor] = useState(Colors.midnightViolet);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    // TODO: persist to Convex
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      <SafeAreaView style={styles.container} edges={['bottom']}>
        {/* Custom header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backText}>‹ Notes</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleSave} style={styles.saveBtn}>
            <Text style={styles.saveBtnText}>{saved ? '✓ Saved' : 'Save'}</Text>
          </TouchableOpacity>
        </View>

        {/* Title */}
        <TextInput
          style={styles.titleInput}
          value={title}
          onChangeText={setTitle}
          placeholder="Note title..."
          placeholderTextColor={Colors.textMuted}
          multiline={false}
        />

        {/* Formatting toolbar */}
        <View style={styles.toolbar}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.toolbarInner}
          >
            {TOOLBAR_ACTIONS.map((action) => (
              <TouchableOpacity key={action.action} style={styles.toolBtn}>
                <Text style={[styles.toolBtnText, action.style]}>{action.icon}</Text>
              </TouchableOpacity>
            ))}
            <View style={styles.toolSep} />
            {/* Text color picker */}
            <TouchableOpacity
              style={styles.colorPickerBtn}
              onPress={() => setShowColorPicker(!showColorPicker)}
            >
              <View style={[styles.colorDot, { backgroundColor: activeTextColor }]} />
              <Text style={styles.toolBtnText}>A</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {showColorPicker && (
          <View style={styles.colorPicker}>
            <Text style={styles.colorPickerLabel}>Text color:</Text>
            {TEXT_COLORS.map((c) => (
              <TouchableOpacity
                key={c}
                style={[
                  styles.colorPickerDot,
                  { backgroundColor: c },
                  activeTextColor === c && styles.colorPickerDotActive,
                ]}
                onPress={() => {
                  setActiveTextColor(c);
                  setShowColorPicker(false);
                }}
              />
            ))}
          </View>
        )}

        {/* Note body */}
        <ScrollView style={styles.body} keyboardShouldPersistTaps="handled">
          <TextInput
            style={[styles.contentInput, { color: activeTextColor }]}
            value={content}
            onChangeText={setContent}
            placeholder="Start writing your notes..."
            placeholderTextColor={Colors.textMuted}
            multiline
            textAlignVertical="top"
          />
          <View style={{ height: 200 }} />
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFEF5' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.lightGold,
    backgroundColor: Colors.midnightViolet,
  },
  backBtn: { padding: 4 },
  backText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.base,
    color: Colors.lightGold,
  },
  saveBtn: {
    backgroundColor: Colors.lightGold,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  saveBtnText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.sm,
    color: Colors.midnightViolet,
  },
  titleInput: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.xl,
    color: Colors.midnightViolet,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(239,221,141,0.5)',
    backgroundColor: '#FFFEF5',
  },
  toolbar: {
    backgroundColor: Colors.midnightViolet,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(239,221,141,0.2)',
  },
  toolbarInner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 4,
  },
  toolBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.08)',
    marginRight: 2,
  },
  toolBtnText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.sm,
    color: Colors.lightGold,
  },
  toolSep: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(239,221,141,0.3)',
    marginHorizontal: 6,
  },
  colorPickerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.08)',
    gap: 4,
  },
  colorDot: { width: 10, height: 10, borderRadius: 5 },
  colorPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.midnightViolet,
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(239,221,141,0.2)',
  },
  colorPickerLabel: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.xs,
    color: 'rgba(244,253,175,0.6)',
    marginRight: 4,
  },
  colorPickerDot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: 'rgba(239,221,141,0.3)',
  },
  colorPickerDotActive: {
    borderColor: Colors.lightGold,
    borderWidth: 2.5,
  },
  body: { flex: 1, backgroundColor: '#FFFEF5' },
  contentInput: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.md,
    paddingHorizontal: 20,
    paddingTop: 16,
    lineHeight: 28,
    minHeight: 400,
  },
});
