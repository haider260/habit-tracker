import React, { memo } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { AppButton } from './AppButton';

type AddHabitFormProps = {
  value: string;
  onChangeText: (text: string) => void;
  onAdd: () => void;
  isDarkMode: boolean;
};

export const AddHabitForm = memo(({ value, onChangeText, onAdd, isDarkMode }: AddHabitFormProps) => (
  <View style={[styles.addRow, isDarkMode && styles.cardDark]}>
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder="Add a habit (workout, reading...)"
      placeholderTextColor={isDarkMode ? '#9CA3AF' : '#6B7280'}
      style={[styles.input, isDarkMode && styles.inputDark]}
      returnKeyType="done"
      onSubmitEditing={onAdd}
    />
    <AppButton label="Add" onPress={onAdd} variant="primary" />
  </View>
));

const styles = StyleSheet.create({
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },
  inputDark: {
    color: '#F9FAFB',
    borderColor: '#374151',
    backgroundColor: '#111827',
  },
  cardDark: {
    backgroundColor: '#111827',
  },
});
