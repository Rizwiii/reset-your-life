/**
 * Design tokens for Reset Your Life.
 *
 * These are placeholder values. Replace them with the tokens from the Figma
 * design system (colors, type scale, spacing, radius) and every screen picks
 * them up automatically. Screens should never hard-code colors or sizes.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#14211C',
    textSecondary: '#5B6B64',
    background: '#FAFBF8',
    backgroundElement: '#EEF2EE',
    backgroundSelected: '#DDE7E0',
    primary: '#2F7D5B',
    onPrimary: '#FFFFFF',
    accent: '#E9A23B',
    danger: '#C2413B',
    onDanger: '#FFFFFF',
    border: '#D5DDD7',
  },
  dark: {
    text: '#EEF3EF',
    textSecondary: '#A3B2AA',
    background: '#0E1512',
    backgroundElement: '#18221E',
    backgroundSelected: '#233029',
    primary: '#5FB88D',
    onPrimary: '#0E1512',
    accent: '#F0B65E',
    danger: '#E2665F',
    onDanger: '#0E1512',
    border: '#2B3832',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radius = {
  small: 8,
  medium: 16,
  large: 24,
  pill: 999,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80, web: 88 }) ?? 0;
export const MaxContentWidth = 800;
