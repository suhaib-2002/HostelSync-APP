/**
 * HostelSync design tokens. Deep indigo with an apricot accent, soft white
 * cards on a lavender-grey ground. Red is reserved for SOS and destructive
 * actions. Text colours are chosen to stay readable on their backgrounds.
 */

export const colors = {
  // Brand
  primary: '#211C54',
  primaryDark: '#16123C',
  primarySoft: '#ECEBFF',
  primaryMuted: '#C9C6F2',
  accent: '#FFC46B',
  accentDark: '#F2AE45',
  accentSoft: '#FFF0D9',

  // Surfaces
  background: '#F4F4FA',
  surface: '#FFFFFF',
  surfaceAlt: '#ECEDF6',
  surfaceSunken: '#E1E3F0',

  // Text
  text: '#15162B',
  textMuted: '#5B5E76',
  textOnPrimary: '#FFFFFF',

  // Lines
  border: '#E1E3F0',
  borderStrong: '#C6C9DE',

  // Feedback
  success: '#0B5F58',
  successSoft: '#DDF5EF',
  warning: '#8A4B08',
  warningSoft: '#FFF0D9',
  danger: '#C81E3A',
  dangerDark: '#9C1130',
  dangerSoft: '#FDE3E7',

  // Match-score scale (>=80, 60-79, <60); the number is always shown too
  scoreHigh: '#0B5F58',
  scoreHighSoft: '#DDF5EF',
  scoreMid: '#8A4B08',
  scoreMidSoft: '#FFF0D9',
  scoreLow: '#9A3412',
  scoreLowSoft: '#FFEDD5',

  // Misc
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(22, 18, 60, 0.45)',
  transparent: 'transparent',
} as const;

/** Font families, loaded in app/_layout.tsx. */
export const fonts = {
  regular: 'Manrope_500Medium',
  medium: 'Manrope_600SemiBold',
  semibold: 'Manrope_700Bold',
  bold: 'Manrope_700Bold',
  heavy: 'Manrope_800ExtraBold',
  heading: 'Sora_700Bold',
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
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
  pill: 999,
  round: 9999,
} as const;

export const typography = {
  fontFamily: 'System',
  sizes: {
    xs: 12,
    sm: 13,
    base: 15,
    lg: 17,
    xl: 21,
    '2xl': 28,
  },
  lineHeights: {
    xs: 17,
    sm: 19,
    base: 22,
    lg: 24,
    xl: 29,
    '2xl': 36,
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
    boxShadow: '0px 2px 8px 0px rgba(33, 28, 84, 0.05)',
    elevation: 1,
  } as const,
  md: {
    boxShadow: '0px 6px 20px 0px rgba(33, 28, 84, 0.07)',
    elevation: 2,
  } as const,
  lg: {
    boxShadow: '0px 12px 28px -4px rgba(33, 28, 84, 0.14)',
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
  fonts,
  spacing,
  radius,
  typography,
  shadows,
  durations,
  minTouchTarget,
} as const;

export type Theme = typeof theme;