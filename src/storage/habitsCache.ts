import AsyncStorage from '@react-native-async-storage/async-storage';

import { Habit } from '../types/habit';

function cacheKey(userId: string): string {
  return `habits-cache-${userId}`;
}

export async function saveCachedHabits(userId: string, habits: Habit[]): Promise<void> {
  await AsyncStorage.setItem(cacheKey(userId), JSON.stringify(habits));
}

export async function getCachedHabits(userId: string): Promise<Habit[]> {
  const raw = await AsyncStorage.getItem(cacheKey(userId));
  if (!raw) {
    return [];
  }
  try {
    return JSON.parse(raw) as Habit[];
  } catch {
    return [];
  }
}
