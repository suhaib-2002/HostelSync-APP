import type { LifestylePreferences } from '@/types';

export const LIFESTYLE_AXES = ['Sleep', 'Tidiness', 'Noise', 'Guests', 'Study'] as const;

/** Converts preferences into 0..1 values, in the order of LIFESTYLE_AXES. */
export function lifestyleValues(p: LifestylePreferences): number[] {
  const [h = 23, m = 0] = p.bedtime.split(':').map(Number);
  // Later bedtimes score higher; hours after midnight count as 24+.
  const hours = (h < 12 ? h + 24 : h) + m / 60;
  const sleep = Math.max(0, Math.min(1, (hours - 21) / 6));
  const tidy = { relaxed: 0.2, moderatelyTidy: 0.6, veryTidy: 1 }[p.cleanliness];
  const noise = { low: 0.2, medium: 0.6, high: 1 }[p.noiseTolerance];
  const guests = { none: 0.2, occasional: 0.6, frequent: 1 }[p.guests];
  const study = { quiet: 0.2, night: 0.45, day: 0.7, group: 1 }[p.studyStyle];
  return [sleep, tidy, noise, guests, study];
}
