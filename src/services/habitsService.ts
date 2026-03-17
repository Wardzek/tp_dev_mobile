import { PostgrestError } from '@supabase/supabase-js';

import { supabase } from '../lib/supabase';
import { Habit, HabitPayload } from '../types/habit';

type HabitsResult = {
  data: Habit[] | null;
  error: PostgrestError | null;
};

type HabitResult = {
  data: Habit | null;
  error: PostgrestError | null;
};

export async function fetchHabitsByUser(userId: string): Promise<HabitsResult> {
  const { data, error } = await supabase
    .from('habits')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  return { data: data as Habit[] | null, error };
}

export async function fetchHabitById(userId: string, habitId: string): Promise<HabitResult> {
  const { data, error } = await supabase
    .from('habits')
    .select('*')
    .eq('id', habitId)
    .eq('user_id', userId)
    .single();

  return { data: data as Habit | null, error };
}

export async function createHabit(userId: string, payload: HabitPayload): Promise<HabitResult> {
  const { data, error } = await supabase
    .from('habits')
    .insert([{ ...payload, user_id: userId }])
    .select('*')
    .single();

  return { data: data as Habit | null, error };
}

export async function updateHabit(
  userId: string,
  habitId: string,
  payload: HabitPayload,
): Promise<HabitResult> {
  const { data, error } = await supabase
    .from('habits')
    .update(payload)
    .eq('id', habitId)
    .eq('user_id', userId)
    .select('*')
    .single();

  return { data: data as Habit | null, error };
}

export async function deleteHabit(userId: string, habitId: string): Promise<PostgrestError | null> {
  const { error } = await supabase.from('habits').delete().eq('id', habitId).eq('user_id', userId);
  return error;
}
