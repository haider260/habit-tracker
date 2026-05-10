import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Habit } from '../types/habit';
import { calculateStreak } from '../utils/habitStats';

type HabitItemProps = {
  habit: Habit;
  isDoneToday: boolean;
  isDarkMode: boolean;
  onToggleDone: () => void;
  onDelete: () => void;
};

export const HabitItem = ({
  habit,
  isDoneToday,
  isDarkMode,
  onToggleDone,
  onDelete,
}: HabitItemProps) => {
  const streak = calculateStreak(habit.completedDates);

  return (
    <View style={[styles.habitCard, isDarkMode && styles.cardDark]}>
      <View style={styles.habitInfo}>
        <Text style={[styles.habitName, isDarkMode && styles.textDark]}>{habit.name}</Text>
        <Text style={[styles.streakText, isDarkMode && styles.textMutedDark]}>
          🔥 {streak} day streak
        </Text>
      </View>
      <View style={styles.habitActions}>
        <Pressable onPress={onToggleDone} style={[styles.doneButton, isDoneToday && styles.doneButtonActive]}>
          <Text style={styles.doneButtonText}>{isDoneToday ? 'Done' : 'Mark'}</Text>
        </Pressable>
        <Pressable onPress={onDelete} style={styles.deleteButton}>
          <Text style={styles.deleteButtonText}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  habitCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  habitInfo: {
    flex: 1,
  },
  habitName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  streakText: {
    marginTop: 4,
    color: '#6B7280',
  },
  habitActions: {
    flexDirection: 'row',
    gap: 8,
  },
  doneButton: {
    backgroundColor: '#E5E7EB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  doneButtonActive: {
    backgroundColor: '#10B981',
  },
  doneButtonText: {
    color: '#111827',
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: '#FEE2E2',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  deleteButtonText: {
    color: '#B91C1C',
    fontWeight: '600',
  },
  textDark: {
    color: '#F9FAFB',
  },
  textMutedDark: {
    color: '#9CA3AF',
  },
  cardDark: {
    backgroundColor: '#111827',
  },
});
