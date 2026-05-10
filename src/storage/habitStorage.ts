import AsyncStorage from '@react-native-async-storage/async-storage';
import { HABITS_STORAGE_KEY } from '../constants/storage';
import { Habit } from '../types/habit';

export const loadHabitsFromStorage = async (): Promise<Habit[]> => {
  const raw = await AsyncStorage.getItem(HABITS_STORAGE_KEY);
  if (!raw) {
    return [];
  }

  const parsed = JSON.parse(raw) as Habit[];
  return Array.isArray(parsed) ? parsed : [];
};

export const saveHabitsToStorage = async (habits: Habit[]): Promise<void> => {
  await AsyncStorage.setItem(HABITS_STORAGE_KEY, JSON.stringify(habits));
};
