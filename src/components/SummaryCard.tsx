import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type SummaryCardProps = {
  doneTodayCount: number;
  totalHabits: number;
  completionPercent: number;
  isDarkMode: boolean;
};

export const SummaryCard = ({
  doneTodayCount,
  totalHabits,
  completionPercent,
  isDarkMode,
}: SummaryCardProps) => (
  <View style={[styles.summaryCard, isDarkMode && styles.cardDark]}>
    <Text style={[styles.summaryLabel, isDarkMode && styles.textMutedDark]}>Today</Text>
    <Text style={[styles.summaryValue, isDarkMode && styles.textDark]}>
      {doneTodayCount}/{totalHabits} habits done ({completionPercent}%)
    </Text>
  </View>
);

const styles = StyleSheet.create({
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },
  summaryLabel: {
    color: '#6B7280',
    fontWeight: '500',
  },
  summaryValue: {
    marginTop: 4,
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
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
