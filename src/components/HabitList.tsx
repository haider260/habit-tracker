import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Habit } from '../types/habit';
import { HabitItem } from './HabitItem';

type HabitListProps = {
  habits: Habit[];
  todayKey: string;
  isDarkMode: boolean;
  onToggleDone: (habitId: string) => void;
  onDeleteHabit: (habitId: string) => void;
};

export const HabitList = ({
  habits,
  todayKey,
  isDarkMode,
  onToggleDone,
  onDeleteHabit,
}: HabitListProps) => (
  <View style={styles.listSection}>
    <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>Habits</Text>
    {habits.length === 0 ? (
      <Text style={[styles.emptyText, isDarkMode && styles.textMutedDark]}>
        No habits yet. Add your first habit above.
      </Text>
    ) : (
      habits.map(habit => (
        <HabitItem
          key={habit.id}
          habit={habit}
          isDoneToday={habit.completedDates.includes(todayKey)}
          isDarkMode={isDarkMode}
          onToggleDone={() => onToggleDone(habit.id)}
          onDelete={() => onDeleteHabit(habit.id)}
        />
      ))
    )}
  </View>
);

const styles = StyleSheet.create({
  listSection: {
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 10,
    marginLeft: 2,
  },
  emptyText: {
    color: '#6B7280',
    fontStyle: 'italic',
    marginLeft: 2,
  },
  textDark: {
    color: '#F9FAFB',
  },
  textMutedDark: {
    color: '#9CA3AF',
  },
});
