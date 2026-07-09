import React, { memo, useMemo } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Habit } from '../types/habit';
import { calculateStreak } from '../utils/habitStats';
import { getMonthCalendarDays, getMonthTitle, toDayKey } from '../utils/date';
import { AppButton } from './AppButton';

type HabitDetailModalProps = {
  habit: Habit | null;
  isDarkMode: boolean;
  visible: boolean;
  onClose: () => void;
};

const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export const HabitDetailModal = memo(
  ({ habit, isDarkMode, visible, onClose }: HabitDetailModalProps) => {
    const today = useMemo(() => new Date(), []);
    const calendarDays = useMemo(() => getMonthCalendarDays(today), [today]);
    const completedDates = useMemo(() => new Set(habit?.completedDates ?? []), [habit]);
    const streak = useMemo(() => calculateStreak(habit?.completedDates ?? []), [habit]);
    const monthTitle = useMemo(() => getMonthTitle(today), [today]);

    if (!habit) {
      return null;
    }

    return (
      <Modal animationType="slide" transparent visible={visible} onRequestClose={onClose}>
        <View style={styles.backdrop}>
          <View style={[styles.sheet, isDarkMode && styles.sheetDark]}>
            <View style={styles.header}>
              <View style={styles.titleWrap}>
                <Text style={[styles.title, isDarkMode && styles.textDark]} numberOfLines={2}>
                  {habit.name}
                </Text>
                <Text style={[styles.meta, isDarkMode && styles.textMutedDark]}>
                  {streak} day streak | {habit.completedDates.length} total check-ins
                </Text>
              </View>
              <Pressable style={styles.closeButton} onPress={onClose}>
                <Text style={styles.closeText}>Close</Text>
              </Pressable>
            </View>

            <Text style={[styles.monthTitle, isDarkMode && styles.textDark]}>{monthTitle}</Text>
            <View style={styles.weekRow}>
              {weekDays.map((day, index) => (
                <Text key={`${day}-${index}`} style={[styles.weekDay, isDarkMode && styles.textMutedDark]}>
                  {day}
                </Text>
              ))}
            </View>

            <View style={styles.calendarGrid}>
              {calendarDays.map(day => {
                const dayKey = toDayKey(day);
                const isCurrentMonth = day.getMonth() === today.getMonth();
                const isCompleted = completedDates.has(dayKey);
                const isToday = dayKey === toDayKey(today);

                return (
                  <View
                    key={dayKey}
                    style={[
                      styles.dayCell,
                      isDarkMode && styles.dayCellDark,
                      isCompleted && styles.dayCompleted,
                      isToday && styles.dayToday,
                    ]}>
                    <Text
                      style={[
                        styles.dayText,
                        isDarkMode && styles.textDark,
                        !isCurrentMonth && styles.dayMuted,
                        isCompleted && styles.dayCompletedText,
                      ]}>
                      {day.getDate()}
                    </Text>
                  </View>
                );
              })}
            </View>

            <View style={styles.footer}>
              <AppButton label="Done" onPress={onClose} variant="primary" />
            </View>
          </View>
        </View>
      </Modal>
    );
  },
);

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(17, 24, 39, 0.48)',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    padding: 18,
  },
  sheetDark: {
    backgroundColor: '#111827',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  titleWrap: {
    flex: 1,
  },
  title: {
    color: '#111827',
    fontSize: 22,
    fontWeight: '800',
  },
  meta: {
    color: '#6B7280',
    marginTop: 4,
  },
  closeButton: {
    paddingVertical: 6,
    paddingHorizontal: 2,
  },
  closeText: {
    color: '#2563EB',
    fontWeight: '700',
  },
  monthTitle: {
    color: '#111827',
    fontSize: 17,
    fontWeight: '800',
    marginTop: 22,
    marginBottom: 12,
  },
  weekRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  weekDay: {
    flex: 1,
    color: '#6B7280',
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'center',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 8,
  },
  dayCell: {
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    backgroundColor: '#F9FAFB',
  },
  dayCellDark: {
    borderColor: '#374151',
    backgroundColor: '#1F2937',
  },
  dayCompleted: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  dayToday: {
    borderColor: '#2563EB',
    borderWidth: 2,
  },
  dayText: {
    color: '#111827',
    fontWeight: '700',
  },
  dayMuted: {
    opacity: 0.35,
  },
  dayCompletedText: {
    color: '#FFFFFF',
  },
  footer: {
    marginTop: 18,
    alignItems: 'stretch',
  },
  textDark: {
    color: '#F9FAFB',
  },
  textMutedDark: {
    color: '#9CA3AF',
  },
});
