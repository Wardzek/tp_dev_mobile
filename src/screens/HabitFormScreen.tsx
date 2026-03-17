import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useAuth } from '../contexts/AuthContext';
import { useThemeMode } from '../contexts/ThemeContext';
import { createHabit, fetchHabitById, updateHabit } from '../services/habitsService';
import {
  LocationPermissionError,
  getCurrentLocationWithLabel,
} from '../services/locationService';
import { HabitPayload } from '../types/habit';
import { HabitsStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<HabitsStackParamList, 'HabitForm'>;

export function HabitFormScreen({ route, navigation }: Props) {
  const { mode } = route.params;
  const habitId = mode === 'edit' ? route.params.habitId : null;
  const { user } = useAuth();
  const { isDark } = useThemeMode();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [targetPerWeek, setTargetPerWeek] = useState('3');
  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);
  const [locationLabel, setLocationLabel] = useState<string | null>(null);
  const [loading, setLoading] = useState(mode === 'edit');
  const [saving, setSaving] = useState(false);
  const [usingLocation, setUsingLocation] = useState(false);

  const textColor = useMemo(() => (isDark ? '#F8FAFC' : '#0F172A'), [isDark]);
  const bgColor = useMemo(() => (isDark ? '#020617' : '#F1F5F9'), [isDark]);

  useEffect(() => {
    if (mode !== 'edit' || !user || !habitId) return;
    fetchHabitById(user.id, habitId)
      .then(({ data, error }) => {
        if (error || !data) {
          Alert.alert('Erreur', error?.message ?? 'Impossible de charger la fiche.');
          navigation.goBack();
          return;
        }
        setTitle(data.title);
        setDescription(data.description ?? '');
        setTargetPerWeek(String(data.target_per_week));
        setLatitude(data.latitude);
        setLongitude(data.longitude);
        setLocationLabel(data.location_label);
      })
      .finally(() => setLoading(false));
  }, [habitId, mode, navigation, user]);

  async function attachCurrentLocation() {
    try {
      setUsingLocation(true);
      const current = await getCurrentLocationWithLabel();
      setLatitude(current.latitude);
      setLongitude(current.longitude);
      setLocationLabel(current.label);
      Alert.alert('Localisation', 'Position enregistree avec succes.');
    } catch (error) {
      if (error instanceof LocationPermissionError) {
        Alert.alert(
          'Permission refusee',
          "Sans permission, la localisation ne peut pas etre attachee a l'habitude.",
        );
      } else {
        Alert.alert('Erreur', 'Impossible de recuperer la localisation.');
      }
    } finally {
      setUsingLocation(false);
    }
  }

  async function submit() {
    if (!user) return;
    if (!title.trim()) {
      Alert.alert('Validation', 'Le titre est obligatoire.');
      return;
    }

    const parsedTarget = Number(targetPerWeek);
    if (!Number.isFinite(parsedTarget) || parsedTarget < 1) {
      Alert.alert('Validation', "L'objectif doit etre un nombre >= 1.");
      return;
    }

    const payload: HabitPayload = {
      title: title.trim(),
      description: description.trim(),
      target_per_week: parsedTarget,
      latitude,
      longitude,
      location_label: locationLabel,
    };

    setSaving(true);
    if (mode === 'create') {
      const { error } = await createHabit(user.id, payload);
      setSaving(false);
      if (error) {
        Alert.alert('Erreur', error.message);
        return;
      }
      navigation.goBack();
      return;
    }

    if (!habitId) {
      setSaving(false);
      Alert.alert('Erreur', 'ID introuvable pour la modification.');
      return;
    }

    const { error } = await updateHabit(user.id, habitId, payload);
    setSaving(false);
    if (error) {
      Alert.alert('Erreur', error.message);
      return;
    }
    navigation.goBack();
  }

  if (loading) {
    return (
      <View style={[styles.centered, { backgroundColor: bgColor }]}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={{ color: textColor, marginTop: 8 }}>Chargement du formulaire...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: bgColor }} contentContainerStyle={styles.container}>
      <Text style={[styles.label, { color: textColor }]}>Titre</Text>
      <TextInput
        style={[styles.input, { color: textColor, borderColor: isDark ? '#334155' : '#CBD5E1' }]}
        value={title}
        onChangeText={setTitle}
        placeholder="Ex: Courir"
        placeholderTextColor={isDark ? '#94A3B8' : '#64748B'}
      />

      <Text style={[styles.label, { color: textColor }]}>Description</Text>
      <TextInput
        style={[
          styles.input,
          styles.multiline,
          { color: textColor, borderColor: isDark ? '#334155' : '#CBD5E1' },
        ]}
        value={description}
        onChangeText={setDescription}
        multiline
        placeholder="Ex: 30 minutes de course tranquille"
        placeholderTextColor={isDark ? '#94A3B8' : '#64748B'}
      />

      <Text style={[styles.label, { color: textColor }]}>Objectif / semaine</Text>
      <TextInput
        style={[styles.input, { color: textColor, borderColor: isDark ? '#334155' : '#CBD5E1' }]}
        value={targetPerWeek}
        onChangeText={setTargetPerWeek}
        keyboardType="number-pad"
      />

      <Pressable style={styles.locationBtn} onPress={attachCurrentLocation} disabled={usingLocation}>
        <Text style={styles.locationText}>
          {usingLocation ? 'Recuperation en cours...' : 'Utiliser ma localisation actuelle'}
        </Text>
      </Pressable>
      <Text style={[styles.locationInfo, { color: textColor }]}>
        {locationLabel
          ? `Position: ${locationLabel} (${latitude?.toFixed(4)}, ${longitude?.toFixed(4)})`
          : 'Aucune position associee'}
      </Text>

      <Pressable style={styles.saveBtn} onPress={submit} disabled={saving}>
        <Text style={styles.saveText}>{saving ? 'Sauvegarde...' : 'Enregistrer'}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 8,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    marginTop: 6,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  multiline: {
    minHeight: 88,
    textAlignVertical: 'top',
  },
  locationBtn: {
    marginTop: 12,
    backgroundColor: '#0EA5E9',
    borderRadius: 10,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  locationInfo: {
    fontSize: 14,
    marginTop: 8,
  },
  saveBtn: {
    marginTop: 18,
    backgroundColor: '#2563EB',
    borderRadius: 10,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
  },
});
