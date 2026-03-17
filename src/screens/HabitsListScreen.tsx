import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useAuth } from '../contexts/AuthContext';
import { useThemeMode } from '../contexts/ThemeContext';
import { fetchHabitsByUser } from '../services/habitsService';
import { getCachedHabits, saveCachedHabits } from '../storage/habitsCache';
import { Habit } from '../types/habit';
import { HabitsStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<HabitsStackParamList, 'HabitsList'>;
type RequestStatus = 'idle' | 'loading' | 'success' | 'error';

export function HabitsListScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { isDark } = useThemeMode();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [requestStatus, setRequestStatus] = useState<RequestStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const textColor = useMemo(() => (isDark ? '#F8FAFC' : '#0F172A'), [isDark]);
  const cardColor = useMemo(() => (isDark ? '#1E293B' : '#FFFFFF'), [isDark]);
  const bgColor = useMemo(() => (isDark ? '#020617' : '#F1F5F9'), [isDark]);

  const loadHabits = useCallback(
    async (showRefresh = false) => {
      if (!user) return;

      if (showRefresh) {
        setRefreshing(true);
      } else {
        setRequestStatus('loading');
      }
      setErrorMessage(null);

      const { data, error } = await fetchHabitsByUser(user.id);

      if (error) {
        const cached = await getCachedHabits(user.id);
        if (cached.length > 0) {
          setHabits(cached);
        }
        setRequestStatus('error');
        setErrorMessage(`${error.message}. Donnees en cache affichees si disponibles.`);
      } else {
        const safeData = data ?? [];
        setHabits(safeData);
        await saveCachedHabits(user.id, safeData);
        setRequestStatus('success');
      }

      setRefreshing(false);
    },
    [user],
  );

  useEffect(() => {
    loadHabits();
  }, [loadHabits]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadHabits(true);
    });
    return unsubscribe;
  }, [navigation, loadHabits]);

  return (
    <View style={[styles.root, { backgroundColor: bgColor }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: textColor }]}>Mes habitudes</Text>
        <Pressable style={styles.addButton} onPress={() => navigation.navigate('HabitForm', { mode: 'create' })}>
          <Text style={styles.addButtonText}>Ajouter</Text>
        </Pressable>
      </View>

      {requestStatus === 'loading' ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color="#2563EB" />
          <Text style={{ color: textColor, marginTop: 8 }}>Chargement...</Text>
        </View>
      ) : null}

      {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

      <FlatList
        data={habits}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => loadHabits(true)} />}
        ListEmptyComponent={
          requestStatus !== 'loading' ? (
            <Text style={[styles.emptyText, { color: textColor }]}>
              Aucune habitude. Cree ta premiere habitude.
            </Text>
          ) : null
        }
        contentContainerStyle={habits.length === 0 ? styles.emptyContainer : undefined}
        renderItem={({ item }) => (
          <Pressable
            style={[styles.card, { backgroundColor: cardColor }]}
            onPress={() => navigation.navigate('HabitDetail', { habitId: item.id })}
          >
            <Text style={[styles.cardTitle, { color: textColor }]}>{item.title}</Text>
            <Text style={[styles.cardSubtitle, { color: textColor }]}>
              {item.description || 'Sans description'}
            </Text>
            <Text style={[styles.cardTarget, { color: '#3B82F6' }]}>Objectif: {item.target_per_week}/semaine</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  addButton: {
    backgroundColor: '#2563EB',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  card: {
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  cardSubtitle: {
    marginTop: 6,
    fontSize: 14,
    opacity: 0.9,
  },
  cardTarget: {
    marginTop: 8,
    fontWeight: '600',
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 16,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
  },
  errorText: {
    color: '#DC2626',
    marginBottom: 10,
    fontWeight: '600',
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
  },
});
