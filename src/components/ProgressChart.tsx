import React from 'react';
import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

type ProgressChartProps = {
  chartData: {
    labels: string[];
    datasets: { data: number[] }[];
  };
  isDarkMode: boolean;
};

export const ProgressChart = ({ chartData, isDarkMode }: ProgressChartProps) => {
  const { width } = useWindowDimensions();

  return (
    <View style={[styles.chartCard, isDarkMode && styles.cardDark]}>
      <Text style={[styles.sectionTitle, isDarkMode && styles.textDark]}>Last 7 days</Text>
      <LineChart
        data={chartData}
        width={Math.max(width - 56, 260)}
        height={180}
        fromZero
        yAxisInterval={1}
        chartConfig={{
          backgroundGradientFrom: isDarkMode ? '#111827' : '#FFFFFF',
          backgroundGradientTo: isDarkMode ? '#111827' : '#FFFFFF',
          decimalPlaces: 0,
          color: opacity => `rgba(59, 130, 246, ${opacity})`,
          labelColor: opacity =>
            isDarkMode ? `rgba(243, 244, 246, ${opacity})` : `rgba(55, 65, 81, ${opacity})`,
          propsForDots: {
            r: '4',
            strokeWidth: '2',
            stroke: '#2563EB',
          },
        }}
        style={styles.chart}
        bezier
      />
    </View>
  );
};

const styles = StyleSheet.create({
  chartCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 12,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 10,
    marginLeft: 2,
  },
  chart: {
    marginTop: 8,
    borderRadius: 12,
    marginRight: 16,
  },
  textDark: {
    color: '#F9FAFB',
  },
  cardDark: {
    backgroundColor: '#111827',
  },
});
