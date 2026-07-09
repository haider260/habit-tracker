import React, { ReactElement, memo, useCallback } from 'react';
import { FlatList, ListRenderItemInfo, StyleSheet, Text, View } from 'react-native';
import { Habit } from '../types/habit';
import { HabitItem } from './HabitItem';

type HabitListProps = {
  habits: Habit[];
  todayKey: string;
  isDarkMode: boolean;
  headerComponent: ReactElement;
  onToggleDone: (habitId: string) => void;
  onDeleteHabit: (habitId: string) => void;
  onEditHabit: (habitId: string, name: string) => void;
  onOpenHabitDetail: (habitId: string) => void;
};

export const HabitList = memo(({
  habits,
  todayKey,
  isDarkMode,
  headerComponent,
  onToggleDone,
  onDeleteHabit,
  onEditHabit,
  onOpenHabitDetail,
}: HabitListProps) => {
  const renderHabit = useCallback(
    ({ item }: ListRenderItemInfo<Habit>) => (
        <HabitItem
          habit={item}
          isDoneToday={item.completedDates.includes(todayKey)}
          isDarkMode={isDarkMode}
          onToggleDone={onToggleDone}
          onEdit={onEditHabit}
          onDelete={onDeleteHabit}
          onOpenDetail={onOpenHabitDetail}
        />
    ),
    [isDarkMode, onDeleteHabit, onEditHabit, onOpenHabitDetail, onToggleDone, todayKey],
  );

  const listHeader = useCallback(
    () => (
      <>
        {headerComponent}
        <View style={styles.listSection}>
          <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>Habits</Text>
        </View>
      </>
    ),
    [headerComponent, isDarkMode],
  );

  const emptyComponent = useCallback(
    () => (
      <Text style={[styles.emptyText, isDarkMode && styles.textMutedDark]}>
        No habits yet. Add your first habit above.
      </Text>
    ),
    [isDarkMode],
  );

  return (
    <FlatList
      data={habits}
      keyExtractor={habit => habit.id}
      renderItem={renderHabit}
      ListHeaderComponent={listHeader}
      ListEmptyComponent={emptyComponent}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      removeClippedSubviews
    />
  );
});

const styles = StyleSheet.create({
  listSection: {
    marginTop: 4,
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 36,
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
