export type HabitsStackParamList = {
  HabitsList: undefined;
  HabitDetail: { habitId: string };
  HabitForm: { mode: 'create' } | { mode: 'edit'; habitId: string };
};
