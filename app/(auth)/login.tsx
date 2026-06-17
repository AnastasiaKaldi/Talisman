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
import { Divider } from '../../components/ui/Divider';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      // TODO: replace with convex signIn('password', { email, password, flow: 'signIn' })
      await new Promise((r) => setTimeout(r, 800));
      router.replace('/(main)');
    } catch {
      setError('Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    // TODO: replace with convex signIn('google')
    router.replace('/(main)');
  };

  return (
    <LinearGradient
      colors={['#F4FDAF', '#EEF8A0', '#F4FDAF']}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo / Brand */}
          <View style={styles.brand}>
            <Text style={styles.rune}>✦</Text>
            <Text style={styles.title}>Talisman</Text>
            <Text style={styles.subtitle}>Your companion for every adventure</Text>
          </View>

          {/* Form card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Welcome back</Text>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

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

            <Button
              label="Sign In"
              onPress={handleLogin}
              loading={loading}
              style={styles.submitBtn}
            />

            <Divider label="or continue with" />

            <TouchableOpacity style={styles.googleBtn} onPress={handleGoogleLogin}>
              <Text style={styles.googleText}>🔑  Sign in with Google</Text>
            </TouchableOpacity>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Don't have an account?  </Text>
              <Link href="/(auth)/signup" asChild>
                <TouchableOpacity>
                  <Text style={styles.footerLink}>Sign up</Text>
                </TouchableOpacity>
              </Link>
            </View>
          </View>

          <Text style={styles.skip} onPress={() => router.replace('/(main)')}>
            Continue without account →
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  flex: { flex: 1 },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    paddingBottom: 48,
  },
  brand: { alignItems: 'center', marginBottom: 40 },
  rune: {
    fontSize: 48,
    color: Colors.midnightViolet,
    marginBottom: 8,
  },
  title: {
    fontFamily: FontFamilies.title,
    fontSize: FontSizes['3xl'],
    color: Colors.midnightViolet,
    letterSpacing: 3,
  },
  subtitle: {
    fontFamily: FontFamilies.subtitleItalic,
    fontSize: FontSizes.base,
    color: Colors.fern,
    marginTop: 8,
    textAlign: 'center',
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
  cardTitle: {
    fontFamily: FontFamilies.subtitle,
    fontSize: FontSizes.xl,
    color: Colors.midnightViolet,
    marginBottom: 20,
    textAlign: 'center',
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
  submitBtn: { marginTop: 8 },
  googleBtn: {
    backgroundColor: Colors.limeCream,
    borderWidth: 1.5,
    borderColor: Colors.lightGold,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  googleText: {
    fontFamily: FontFamilies.bodySemiBold,
    fontSize: FontSizes.base,
    color: Colors.midnightViolet,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
  },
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
  skip: {
    fontFamily: FontFamilies.body,
    fontSize: FontSizes.sm,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 24,
    textDecorationLine: 'underline',
  },
});
