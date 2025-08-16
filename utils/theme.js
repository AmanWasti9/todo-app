import { MD3LightTheme } from 'react-native-paper';

export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6366f1', // Indigo
    primaryContainer: '#e0e7ff',
    secondary: '#8b5cf6', // Purple
    secondaryContainer: '#f3e8ff',
    tertiary: '#06b6d4', // Cyan
    tertiaryContainer: '#cffafe',
    surface: '#ffffff',
    surfaceVariant: '#f8fafc',
    background: '#f8fafc',
    error: '#ef4444',
    errorContainer: '#fef2f2',
    onPrimary: '#ffffff',
    onSecondary: '#ffffff',
    onTertiary: '#ffffff',
    onSurface: '#1e293b',
    onSurfaceVariant: '#64748b',
    onBackground: '#1e293b',
    outline: '#cbd5e1',
    outlineVariant: '#e2e8f0',
  },
};

export const colors = {
  // Category colors
  work: '#3b82f6', // Blue
  personal: '#10b981', // Green
  urgent: '#ef4444', // Red
  shopping: '#f59e0b', // Amber
  health: '#8b5cf6', // Purple
  
  // Priority colors
  high: '#ef4444',
  medium: '#f59e0b',
  low: '#10b981',
  
  // Status colors
  completed: '#10b981',
  pending: '#6b7280',
};