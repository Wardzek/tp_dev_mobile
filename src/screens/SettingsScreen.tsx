import { Alert, Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import { useAuth } from '../contexts/AuthContext';
import { useThemeMode } from '../contexts/ThemeContext';

export function SettingsScreen() {
  const { user, signOut } = useAuth();
  const { isDark, toggleTheme } = useThemeMode();

  const bgColor = isDark ? '#020617' : '#F1F5F9';
  const cardColor = isDark ? '#1E293B' : '#FFFFFF';
  const textColor = isDark ? '#F8FAFC' : '#0F172A';

  async function onSignOut() {
    const error = await signOut();
    if (error) {
      Alert.alert('Erreur', error);
    }
  }

  return (
    <View style={[styles.root, { backgroundColor: bgColor }]}>
      <View style={[styles.card, { backgroundColor: cardColor }]}>
        <Text style={[styles.title, { color: textColor }]}>Parametres</Text>
        <Text style={[styles.info, { color: textColor }]}>Compte : {user?.email ?? 'inconnu'}</Text>

        <View style={styles.themeRow}>
          <Text style={[styles.info, { color: textColor }]}>Theme sombre</Text>
          <Switch value={isDark} onValueChange={toggleTheme} />
        </View>

        <Pressable style={styles.logoutButton} onPress={onSignOut}>
          <Text style={styles.logoutText}>Se deconnecter</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    padding: 16,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  info: {
    fontSize: 16,
  },
  themeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoutButton: {
    marginTop: 8,
    minHeight: 46,
    borderRadius: 10,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
