import { Habit } from '../types/habit';
import { toDayKey } from './date';

export const calculateStreak = (completedDates: string[]): number => {
  const completedSet = new Set(completedDates);
  let streak = 0;
  const date = new Date();

  while (true) {
    const dayKey = toDayKey(date);
    if (!completedSet.has(dayKey)) {
      break;
    }
    streak += 1;
    date.setDate(date.getDate() - 1);
  }

  return streak;
};

export const getChartData = (habits: Habit[]) => {
  const labels: string[] = [];
  const values: number[] = [];

  for (let i = 6; i >= 0; i -= 1) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dayKey = toDayKey(date);
    const doneCount = habits.filter(habit => habit.completedDates.includes(dayKey)).length;

    labels.push(date.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 1));
    values.push(doneCount);
  }

  return {
    labels,
    datasets: [{ data: values }],
  };
};

export const getTodayCompletion = (habits: Habit[], todayKey: string) => {
  const doneTodayCount = habits.filter(habit => habit.completedDates.includes(todayKey)).length;
  const completionPercent = habits.length ? Math.round((doneTodayCount / habits.length) * 100) : 0;

  return { doneTodayCount, completionPercent };
};
