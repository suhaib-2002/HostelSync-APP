/**
 * HostelSync Design Tokens
 *
 * A calm, friendly and trustworthy palette aimed at students, parents and
 * hostel owners. The accent colour (teal) communicates stability and safety;
 * amber is used sparingly for attention; red is reserved exclusively for SOS
 * and danger states so it always carries meaning.
 */

export const colors = {
  // Brand
  primary: '#0D9488',
  primaryDark: '#0F766E',
  primarySoft: '#CCFBF1',
  accent: '#F59E0B',
  accentSoft: '#FEF3C7',

  // Surfaces
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F5F9',
  surfaceSunken: '#E2E8F0',

  // Text
  text: '#0F172A',
  textMuted: '#64748B',
  textOnPrimary: '#FFFFFF',

  // Lines
  border: '#E2E8F0',
  borderStrong: '#CBD5E1',

  // Feedback
  success: '#16A34A',
  successSoft: '#DCFCE7',
  warning: '#D97706',
  warningSoft: '#FEF3C7',
  danger: '#DC2626',
  dangerSoft: '#FEE2E2',

  // Match-score scale (>=80 green, 60-79 amber, <60 orange)
  scoreHigh: '#16A34A', // >= 80
  scoreHighSoft: '#DCFCE7',
  scoreMid: '#F59E0B', // 60 - 79
  scoreMidSoft: '#FEF3C7',
  scoreLow: '#EA580C', // < 60
  scoreLowSoft: '#FFEDD5',

  // Misc
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(15, 23, 42, 0.45)',
  transparent: 'transparent',
} as const;

export type ColorToken = keyof typeof colors;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
} as const;

export const radius = {
  none: 0,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  pill: 999,
  round: 9999,
} as const;

export const typography = {
  fontFamily: 'System',
  sizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 20,
    xl: 24,
    '2xl': 32,
  },
  lineHeights: {
    xs: 16,
    sm: 20,
    base: 24,
    lg: 28,
    xl: 32,
    '2xl': 40,
  },
  weights: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    heavy: '800',
  },
} as const;

export const shadows = {
  none: 'none',
  sm: {
    boxShadow: '0px 1px 2px 0px rgba(15, 23, 42, 0.06)',
    elevation: 1,
  } as const,
  md: {
    boxShadow: '0px 4px 12px -2px rgba(15, 23, 42, 0.10)',
    elevation: 3,
  } as const,
  lg: {
    boxShadow: '0px 12px 24px -4px rgba(15, 23, 42, 0.12)',
    elevation: 6,
  } as const,
};

export const durations = {
  fast: 150,
  base: 250,
  slow: 400,
} as const;

/** Minimum touch target per platform accessibility guidance. */
export const minTouchTarget = 44;

export const theme = {
  colors,
  spacing,
  radius,
  typography,
  shadows,
  durations,
  minTouchTarget,
} as const;

export type Theme = typeof theme;