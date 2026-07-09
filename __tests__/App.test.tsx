/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(),
  getItem: jest.fn(() => Promise.resolve(null)),
  removeItem: jest.fn(),
  clear: jest.fn(),
}));

jest.mock('react-native-chart-kit', () => {
  const ReactNative = require('react-native');
  return {
    LineChart: ReactNative.View,
  };
});

jest.mock('react-native-safe-area-context', () => {
  const ReactNative = require('react-native');

  return {
    SafeAreaProvider: ({ children }: { children: unknown }) => children,
    SafeAreaView: ReactNative.View,
    useSafeAreaInsets: () => ({ top: 59, right: 0, bottom: 34, left: 0 }),
  };
});

test('renders correctly', async () => {
  jest.useFakeTimers();

  await ReactTestRenderer.act(async () => {
    ReactTestRenderer.create(<App />);
    await Promise.resolve();
  });

  ReactTestRenderer.act(() => {
    jest.runOnlyPendingTimers();
  });

  jest.useRealTimers();
});
