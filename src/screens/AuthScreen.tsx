import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useAuth } from '../contexts/AuthContext';
import { useThemeMode } from '../contexts/ThemeContext';

export function AuthScreen() {
  const { signIn, signUp } = useAuth();
  const { isDark } = useThemeMode();

  const [isSignupMode, setIsSignupMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const textColor = isDark ? '#FAFAFA' : '#0F172A';
  const bgColor = isDark ? '#0B1120' : '#F8FAFC';
  const cardColor = isDark ? '#111827' : '#FFFFFF';

  async function submit() {
    if (!email.includes('@') || password.length < 6) {
      Alert.alert('Validation', 'Email invalide ou mot de passe trop court (6 caractères min).');
      return;
    }
    setLoading(true);
    const error = isSignupMode ? await signUp(email.trim(), password) : await signIn(email.trim(), password);
    setLoading(false);

    if (error) {
      Alert.alert('Erreur', error);
      return;
    }

    if (isSignupMode) {
      Alert.alert('Inscription', 'Compte cree avec succes. Tu peux te connecter.');
      setIsSignupMode(false);
      setPassword('');
    }
  }

  return (
    <View style={[styles.root, { backgroundColor: bgColor }]}>
      <View style={[styles.card, { backgroundColor: cardColor }]}>
        <Text style={[styles.title, { color: textColor }]}>HabitFlow</Text>
        <Text style={[styles.subtitle, { color: textColor }]}>
          {isSignupMode ? 'Créer un compte' : 'Se connecter'}
        </Text>

        <TextInput
          placeholder="Email"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
          style={[styles.input, { color: textColor, borderColor: isDark ? '#334155' : '#CBD5E1' }]}
          placeholderTextColor={isDark ? '#94A3B8' : '#64748B'}
        />
        <TextInput
          placeholder="Mot de passe"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={[styles.input, { color: textColor, borderColor: isDark ? '#334155' : '#CBD5E1' }]}
          placeholderTextColor={isDark ? '#94A3B8' : '#64748B'}
        />

        <Pressable style={styles.primaryButton} onPress={submit} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.primaryText}>{isSignupMode ? 'Créer mon compte' : 'Connexion'}</Text>
          )}
        </Pressable>

        <Pressable onPress={() => setIsSignupMode((prev) => !prev)}>
          <Text style={styles.link}>
            {isSignupMode ? 'Déjà inscrit ? Se connecter' : 'Pas de compte ? Créer un compte'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    gap: 12,
    shadowColor: '#0F172A',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  primaryButton: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    marginTop: 4,
  },
  primaryText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  link: {
    textAlign: 'center',
    color: '#2563EB',
    fontWeight: '600',
    marginTop: 4,
  },
});
