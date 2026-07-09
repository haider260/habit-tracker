import React, { memo, useCallback, useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Habit } from '../types/habit';
import { calculateStreak } from '../utils/habitStats';
import { AppButton } from './AppButton';

type HabitItemProps = {
  habit: Habit;
  isDoneToday: boolean;
  isDarkMode: boolean;
  onToggleDone: (habitId: string) => void;
  onEdit: (habitId: string, name: string) => void;
  onDelete: (habitId: string) => void;
  onOpenDetail: (habitId: string) => void;
};

export const HabitItem = memo(({
  habit,
  isDoneToday,
  isDarkMode,
  onToggleDone,
  onEdit,
  onDelete,
  onOpenDetail,
}: HabitItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draftName, setDraftName] = useState(habit.name);
  const streak = calculateStreak(habit.completedDates);

  useEffect(() => {
    setDraftName(habit.name);
  }, [habit.name]);

  const startEditing = useCallback(() => {
    setIsEditing(true);
  }, []);

  const toggleDone = useCallback(() => {
    onToggleDone(habit.id);
  }, [habit.id, onToggleDone]);

  const openDetail = useCallback(() => {
    onOpenDetail(habit.id);
  }, [habit.id, onOpenDetail]);

  const deleteHabit = useCallback(() => {
    onDelete(habit.id);
  }, [habit.id, onDelete]);

  const cancelEditing = useCallback(() => {
    setDraftName(habit.name);
    setIsEditing(false);
  }, [habit.name]);

  const saveEditing = useCallback(() => {
    const trimmed = draftName.trim();
    if (!trimmed) {
      return;
    }

    onEdit(habit.id, trimmed);
    setIsEditing(false);
  }, [draftName, habit.id, onEdit]);

  return (
    <View style={[styles.habitCard, isDarkMode && styles.cardDark]}>
      <View style={styles.habitInfo}>
        {isEditing ? (
          <TextInput
            value={draftName}
            onChangeText={setDraftName}
            autoFocus
            returnKeyType="done"
            onSubmitEditing={saveEditing}
            style={[styles.editInput, isDarkMode && styles.editInputDark]}
          />
        ) : (
          <Text style={[styles.habitName, isDarkMode && styles.textDark]} numberOfLines={2}>
            {habit.name}
          </Text>
        )}
        <Text style={[styles.streakText, isDarkMode && styles.textMutedDark]}>
          🔥 {streak} day streak
        </Text>
      </View>
      <View style={styles.actionColumn}>
        {isEditing ? (
          <View style={styles.habitActions}>
            <AppButton label="Save" onPress={saveEditing} variant="success" />
            <AppButton label="Cancel" onPress={cancelEditing} />
          </View>
        ) : (
          <>
            <View style={styles.habitActions}>
              <AppButton
                label={isDoneToday ? 'Done' : 'Mark'}
                onPress={toggleDone}
                variant={isDoneToday ? 'success' : 'secondary'}
              />
              <AppButton label="Details" onPress={openDetail} />
            </View>
            <View style={styles.habitActions}>
              <AppButton label="Edit" onPress={startEditing} />
              <AppButton label="Delete" onPress={deleteHabit} variant="danger" />
            </View>
          </>
        )}
      </View>
    </View>
  );
});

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
  actionColumn: {
    gap: 8,
    alignItems: 'flex-end',
  },
  editInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    color: '#111827',
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 16,
    fontWeight: '600',
    backgroundColor: '#FFFFFF',
  },
  editInputDark: {
    borderColor: '#374151',
    color: '#F9FAFB',
    backgroundColor: '#1F2937',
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
