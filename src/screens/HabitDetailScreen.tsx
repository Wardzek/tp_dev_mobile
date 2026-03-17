import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import { useAuth } from '../contexts/AuthContext';
import { useThemeMode } from '../contexts/ThemeContext';
import { deleteHabit, fetchHabitById } from '../services/habitsService';
import { Habit } from '../types/habit';
import { HabitsStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<HabitsStackParamList, 'HabitDetail'>;

export function HabitDetailScreen({ route, navigation }: Props) {
  const { habitId } = route.params;
  const { user } = useAuth();
  const { isDark } = useThemeMode();

  const [habit, setHabit] = useState<Habit | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const textColor = useMemo(() => (isDark ? '#F8FAFC' : '#0F172A'), [isDark]);
  const bgColor = useMemo(() => (isDark ? '#020617' : '#F1F5F9'), [isDark]);

  const loadDetail = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    const { data, error: apiError } = await fetchHabitById(user.id, habitId);
    if (apiError || !data) {
      setError(apiError?.message ?? 'Element introuvable.');
    } else {
      setHabit(data);
    }
    setLoading(false);
  }, [habitId, user]);

  useEffect(() => {
    loadDetail();
  }, [loadDetail]);

  async function onDelete() {
    if (!user || !habit) return;
    Alert.alert('Confirmation', 'Supprimer cette habitude ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: async () => {
          setDeleting(true);
          const deleteError = await deleteHabit(user.id, habit.id);
          setDeleting(false);
          if (deleteError) {
            Alert.alert('Erreur', deleteError.message);
            return;
          }
          navigation.goBack();
        },
      },
    ]);
  }

  if (loading) {
    return (
      <View style={[styles.centered, { backgroundColor: bgColor }]}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={{ color: textColor, marginTop: 8 }}>Chargement...</Text>
      </View>
    );
  }

  if (!habit) {
    return (
      <View style={[styles.centered, { backgroundColor: bgColor }]}>
        <Text style={{ color: '#DC2626', fontWeight: '600' }}>{error ?? 'Erreur inattendue.'}</Text>
      </View>
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: bgColor }]}>
      <Text style={[styles.title, { color: textColor }]}>{habit.title}</Text>
      <Text style={[styles.description, { color: textColor }]}>
        {habit.description || 'Aucune description'}
      </Text>
      <Text style={[styles.meta, { color: textColor }]}>Objectif : {habit.target_per_week} fois / semaine</Text>
      <Text style={[styles.meta, { color: textColor }]}>
        Localisation : {habit.location_label || 'Non renseignee'}
      </Text>

      <View style={styles.actions}>
        <Pressable
          style={[styles.actionButton, { backgroundColor: '#2563EB' }]}
          onPress={() => navigation.navigate('HabitForm', { mode: 'edit', habitId: habit.id })}
        >
          <Text style={styles.actionText}>Modifier</Text>
        </Pressable>
        <Pressable style={[styles.actionButton, { backgroundColor: '#DC2626' }]} onPress={onDelete}>
          <Text style={styles.actionText}>{deleting ? 'Suppression...' : 'Supprimer'}</Text>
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
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
  },
  description: {
    marginTop: 10,
    fontSize: 16,
    lineHeight: 22,
  },
  meta: {
    marginTop: 10,
    fontSize: 15,
  },
  actions: {
    marginTop: 20,
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
    minHeight: 46,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
