import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

type AddHabitFormProps = {
  value: string;
  onChangeText: (text: string) => void;
  onAdd: () => void;
  isDarkMode: boolean;
};

export const AddHabitForm = ({ value, onChangeText, onAdd, isDarkMode }: AddHabitFormProps) => (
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
    <Pressable style={styles.primaryButton} onPress={onAdd}>
      <Text style={styles.primaryButtonText}>Add</Text>
    </Pressable>
  </View>
);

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
  primaryButton: {
    backgroundColor: '#2563EB',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  cardDark: {
    backgroundColor: '#111827',
  },
});
