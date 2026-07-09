import React, { useCallback, useMemo, useState } from 'react';
import {
  Alert,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AddHabitForm } from '../components/AddHabitForm';
import { HabitDetailModal } from '../components/HabitDetailModal';
import { HabitList } from '../components/HabitList';
import { ProgressChart } from '../components/ProgressChart';
import { SummaryCard } from '../components/SummaryCard';
import { useHabits } from '../hooks/useHabits';
import { getChartData, getTodayCompletion } from '../utils/habitStats';

export const LandingScreen = (): React.JSX.Element => {
  const isDarkMode = useColorScheme() === 'dark';
  const {
    habits,
    todayKey,
    newHabitName,
    setNewHabitName,
    addHabit,
    deleteHabit,
    updateHabitName,
    toggleTodayDone,
  } = useHabits();
  const [selectedHabitId, setSelectedHabitId] = useState<string | null>(null);

  const chartData = useMemo(() => getChartData(habits), [habits]);
  const { doneTodayCount, completionPercent } = useMemo(
    () => getTodayCompletion(habits, todayKey),
    [habits, todayKey],
  );
  const selectedHabit = useMemo(
    () => habits.find(habit => habit.id === selectedHabitId) ?? null,
    [habits, selectedHabitId],
  );

  const openHabitDetail = useCallback((habitId: string) => {
    setSelectedHabitId(habitId);
  }, []);

  const closeHabitDetail = useCallback(() => {
    setSelectedHabitId(null);
  }, []);

  const confirmDeleteHabit = useCallback(
    (habitId: string) => {
      Alert.alert('Delete habit?', 'This will remove the habit and its saved history.', [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            deleteHabit(habitId);
            setSelectedHabitId(currentId => (currentId === habitId ? null : currentId));
          },
        },
      ]);
    },
    [deleteHabit],
  );

  const headerComponent = useMemo(
    () => (
      <View>
        <Text style={[styles.title, isDarkMode && styles.textDark]}>Habit Tracker</Text>
        <Text style={[styles.subtitle, isDarkMode && styles.textMutedDark]}>
          Track daily consistency with simple streaks.
        </Text>

        <AddHabitForm
          value={newHabitName}
          onChangeText={setNewHabitName}
          onAdd={addHabit}
          isDarkMode={isDarkMode}
        />
        <SummaryCard
          doneTodayCount={doneTodayCount}
          totalHabits={habits.length}
          completionPercent={completionPercent}
          isDarkMode={isDarkMode}
        />
        <ProgressChart chartData={chartData} isDarkMode={isDarkMode} />
      </View>
    ),
    [
      addHabit,
      chartData,
      completionPercent,
      doneTodayCount,
      habits.length,
      isDarkMode,
      newHabitName,
      setNewHabitName,
    ],
  );

  return (
    <SafeAreaView style={[styles.safeArea, isDarkMode && styles.safeAreaDark]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <HabitList
        habits={habits}
        todayKey={todayKey}
        isDarkMode={isDarkMode}
        headerComponent={headerComponent}
        onToggleDone={toggleTodayDone}
        onEditHabit={updateHabitName}
        onDeleteHabit={confirmDeleteHabit}
        onOpenHabitDetail={openHabitDetail}
      />
      <HabitDetailModal
        habit={selectedHabit}
        isDarkMode={isDarkMode}
        visible={selectedHabit !== null}
        onClose={closeHabitDetail}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  safeAreaDark: {
    backgroundColor: '#030712',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 16,
    color: '#4B5563',
  },
  textDark: {
    color: '#F9FAFB',
  },
  textMutedDark: {
    color: '#9CA3AF',
  },
});
