export interface Habit {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  target_per_week: number;
  latitude: number | null;
  longitude: number | null;
  location_label: string | null;
  created_at: string;
}

export interface HabitPayload {
  title: string;
  description: string;
  target_per_week: number;
  latitude: number | null;
  longitude: number | null;
  location_label: string | null;
}
