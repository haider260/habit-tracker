import React, { useMemo } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AddHabitForm } from '../components/AddHabitForm';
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
    toggleTodayDone,
  } = useHabits();

  const chartData = useMemo(() => getChartData(habits), [habits]);
  const { doneTodayCount, completionPercent } = useMemo(
    () => getTodayCompletion(habits, todayKey),
    [habits, todayKey],
  );

  return (
    <SafeAreaView style={[styles.safeArea, isDarkMode && styles.safeAreaDark]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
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
        <HabitList
          habits={habits}
          todayKey={todayKey}
          isDarkMode={isDarkMode}
          onToggleDone={toggleTodayDone}
          onDeleteHabit={deleteHabit}
        />
      </ScrollView>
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
  content: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: 36,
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
