import React, { memo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

type AppButtonVariant = 'primary' | 'secondary' | 'danger' | 'success';

type AppButtonProps = {
  label: string;
  onPress: () => void;
  variant?: AppButtonVariant;
};

export const AppButton = memo(({ label, onPress, variant = 'secondary' }: AppButtonProps) => (
  <Pressable style={[styles.button, styles[variant]]} onPress={onPress}>
    <Text
      style={[
        styles.label,
        (variant === 'primary' || variant === 'success') && styles.lightLabel,
        variant === 'danger' && styles.dangerLabel,
      ]}>
      {label}
    </Text>
  </Pressable>
));

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: '#2563EB',
  },
  secondary: {
    backgroundColor: '#E5E7EB',
  },
  danger: {
    backgroundColor: '#FEE2E2',
  },
  success: {
    backgroundColor: '#10B981',
  },
  label: {
    color: '#111827',
    fontWeight: '700',
  },
  lightLabel: {
    color: '#FFFFFF',
  },
  dangerLabel: {
    color: '#B91C1C',
  },
});
