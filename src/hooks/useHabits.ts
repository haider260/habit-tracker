import { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import { loadHabitsFromStorage, saveHabitsToStorage } from '../storage/habitStorage';
import { Habit } from '../types/habit';
import { toDayKey } from '../utils/date';

export const useHabits = () => {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [newHabitName, setNewHabitName] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  const todayKey = useMemo(() => toDayKey(new Date()), []);

  useEffect(() => {
    const loadHabits = async () => {
      try {
        const loadedHabits = await loadHabitsFromStorage();
        setHabits(loadedHabits);
      } catch {
        Alert.alert('Load error', 'Could not load saved habits.');
      } finally {
        setIsLoaded(true);
      }
    };

    loadHabits();
  }, []);

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    const saveHabits = async () => {
      try {
        await saveHabitsToStorage(habits);
      } catch {
        Alert.alert('Save error', 'Could not save habits locally.');
      }
    };

    saveHabits();
  }, [habits, isLoaded]);

  const addHabit = useCallback(() => {
    const trimmed = newHabitName.trim();
    if (!trimmed) {
      return;
    }

    const newHabit: Habit = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: trimmed,
      createdAt: new Date().toISOString(),
      completedDates: [],
    };

    setHabits(prev => [newHabit, ...prev]);
    setNewHabitName('');
  }, [newHabitName]);

  const deleteHabit = useCallback((habitId: string) => {
    setHabits(prev => prev.filter(habit => habit.id !== habitId));
  }, []);

  const updateHabitName = useCallback((habitId: string, nextName: string) => {
    const trimmed = nextName.trim();
    if (!trimmed) {
      return;
    }

    setHabits(prev =>
      prev.map(habit => (habit.id === habitId ? { ...habit, name: trimmed } : habit)),
    );
  }, []);

  const toggleTodayDone = useCallback(
    (habitId: string) => {
      setHabits(prev =>
        prev.map(habit => {
          if (habit.id !== habitId) {
            return habit;
          }

          const hasCompletedToday = habit.completedDates.includes(todayKey);
          return {
            ...habit,
            completedDates: hasCompletedToday
              ? habit.completedDates.filter(date => date !== todayKey)
              : [...habit.completedDates, todayKey],
          };
        }),
      );
    },
    [todayKey],
  );

  return {
    habits,
    todayKey,
    newHabitName,
    setNewHabitName,
    addHabit,
    deleteHabit,
    updateHabitName,
    toggleTodayDone,
  };
};
