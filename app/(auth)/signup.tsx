import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, router } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { FontFamilies, FontSizes } from '../../constants/Fonts';
import { Button } from '../../components/ui/Button';

export default function SignupScreen() {
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'player' | 'dm' | 'both'>('both');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSignup = async () => {
    if (!displayName || !email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      // TODO: replace with convex signIn('password', { email, password, flow: 'signUp' }) + createProfile
      await new Promise((r) => setTimeout(r, 800));
      router.replace('/(main)');
    } catch {
      setError('Could not create account. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const roles: { key: 'player' | 'dm' | 'both'; label: string; desc: string }[] = [
    { key: 'player', label: '⚔️  Player', desc: 'Roll dice, manage characters' },
    { key: 'dm', label: '👑  Dungeon Master', desc: 'Run sessions, manage maps' },
    { key: 'both', label: '✨  Both', desc: 'Access everything' },
  ];

  return (
    <LinearGradient colors={['#F4FDAF', '#EEF8A0', '#F4FDAF']} style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.flex}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <TouchableOpacity style={styles.back} onPress={() => router.back()}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <View style={styles.brand}>
            <Text style={styles.title}>Join Talisman</Text>
            <Text style={styles.subtitle}>Create your adventurer profile</Text>
          </View>

          <View style={styles.card}>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <View style={styles.field}>
              <Text style={styles.label}>Display Name</Text>
              <TextInput
                style={styles.input}
                value={displayName}
                onChangeText={setDisplayName}
                placeholder="Gandalf the Grey"
                placeholderTextColor={Colors.textMuted}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="your@email.com"
                placeholderTextColor={Colors.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                placeholderTextColor={Colors.textMuted}
                secureTextEntry
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>I am a...</Text>
              <View style={styles.roleRow}>
                {roles.map((r) => (
                  <TouchableOpacity
                    key={r.key}
                    style={[styles.roleCard, role === r.key && styles.roleCardActive]}
                    onPress={() => setRole(r.key)}
                  >
                    <Text style={[styles.roleLabel, role === r.key && styles.roleLabelActive]}>
                      {r.label}
                    </Text>
                    <Text style={[styles.roleDesc, role === r.key && styles.roleDescActive]}>
                      {r.desc}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <Button label="Create Account" onPress={handleSignup} loading={loading} style={styles.btn} />

            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account?  </Text>
              <Link href="/(auth)/login" asChild>
                <TouchableOpacity>
                  <Text style={styles.footerLink}>Sign in</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  scroll: { flexGrow: 1, padding: 24, paddingBottom: 48 },
  back: { marginBottom: 16, marginTop: 8 },
  backText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.sm,
    color: Colors.fern,
  },
  brand: { alignItems: 'center', marginBottom: 32 },
  title: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes['2xl'],
    color: Colors.midnightViolet,
    letterSpacing: 2,
  },
  subtitle: {
    fontFamily: FontFamilies.subtitleItalic,
    fontSize: FontSizes.base,
    color: Colors.fern,
    marginTop: 8,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 24,
    padding: 28,
    borderWidth: 1,
    borderColor: Colors.lightGold,
    shadowColor: Colors.midnightViolet,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  field: { marginBottom: 16 },
  label: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.sm,
    color: Colors.midnightViolet,
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: Colors.limeCream,
    borderWidth: 1.5,
    borderColor: Colors.lightGold,
    borderRadius: 12,
    padding: 14,
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.base,
    color: Colors.midnightViolet,
  },
  roleRow: { flexDirection: 'column', gap: 8 },
  roleCard: {
    borderWidth: 1.5,
    borderColor: Colors.lightGold,
    borderRadius: 12,
    padding: 14,
    backgroundColor: Colors.limeCream,
  },
  roleCardActive: {
    backgroundColor: Colors.midnightViolet,
    borderColor: Colors.midnightViolet,
  },
  roleLabel: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.base,
    color: Colors.midnightViolet,
  },
  roleLabelActive: { color: Colors.lightGold },
  roleDesc: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    marginTop: 2,
  },
  roleDescActive: { color: Colors.limeCream },
  btn: { marginTop: 8 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  footerText: { fontFamily: FontFamilies.body, fontSize: FontSizes.sm, color: Colors.textMuted },
  footerLink: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.sm,
    color: Colors.fern,
    textDecorationLine: 'underline',
  },
  errorText: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: Colors.error,
    marginBottom: 12,
    textAlign: 'center',
  },
});
