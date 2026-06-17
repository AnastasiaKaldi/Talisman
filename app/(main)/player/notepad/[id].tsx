import React, { useState } from 'react';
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
  { icon: 'B', action: 'bold' },
  { icon: 'I', action: 'italic' },
  { icon: 'U', action: 'underline' },
  { icon: 'H1', action: 'h1' },
  { icon: 'H2', action: 'h2' },
  { icon: '📌', action: 'pin' },
];

export default function PlayerNoteEditor() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const isNew = id === 'new';

  const [title, setTitle] = useState(isNew ? '' : 'Quest: The Missing Merchant');
  const [content, setContent] = useState(
    isNew ? '' : 'We need to find Gundren Rockseeker who went missing on the Triboar Trail.\n\nLast seen traveling ahead of us to Phandalin.\n\nReward: 10gp each on safe arrival of the cart.'
  );
  const [saved, setSaved] = useState(false);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      <SafeAreaView style={styles.container} edges={['bottom']}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backText}>‹ Notes</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setSaved(true);
              setTimeout(() => setSaved(false), 2000);
            }}
            style={styles.saveBtn}
          >
            <Text style={styles.saveBtnText}>{saved ? '✓ Saved' : 'Save'}</Text>
          </TouchableOpacity>
        </View>

        <TextInput
          style={styles.titleInput}
          value={title}
          onChangeText={setTitle}
          placeholder="Note title..."
          placeholderTextColor={Colors.textMuted}
        />

        <View style={styles.toolbar}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.toolbarInner}>
            {TOOLBAR_ACTIONS.map((action) => (
              <TouchableOpacity key={action.action} style={styles.toolBtn}>
                <Text style={styles.toolBtnText}>{action.icon}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <ScrollView style={styles.body} keyboardShouldPersistTaps="handled">
          <TextInput
            style={styles.contentInput}
            value={content}
            onChangeText={setContent}
            placeholder="Write your notes here..."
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
    backgroundColor: Colors.darkSlateGreen,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(244,253,175,0.2)',
  },
  backBtn: { padding: 4 },
  backText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.base,
    color: Colors.limeCream,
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
    color: Colors.darkSlateGreen,
  },
  titleInput: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.xl,
    color: Colors.midnightViolet,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(239,221,141,0.5)',
  },
  toolbar: {
    backgroundColor: Colors.darkSlateGreen,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(244,253,175,0.15)',
  },
  toolbarInner: {
    flexDirection: 'row',
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 4,
  },
  toolBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  toolBtnText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.sm,
    color: Colors.limeCream,
  },
  body: { flex: 1 },
  contentInput: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.md,
    color: Colors.midnightViolet,
    paddingHorizontal: 20,
    paddingTop: 16,
    lineHeight: 28,
    minHeight: 400,
  },
});
