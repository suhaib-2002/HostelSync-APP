import { theme as defaultTheme } from '@/theme';

export type Theme = typeof defaultTheme;

/**
 * Access to design tokens. The app uses a single light theme today, but this
 * hook centralises access so a future dark mode or runtime theme switch does
 * not require touching every component.
 */
export function useTheme(): Theme {
  return defaultTheme;
}

export { theme } from '@/theme';