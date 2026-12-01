import { View, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme, type Theme } from '@/hooks/use-theme';
import { AppText, type TextVariant } from '@/components/ui/AppText';

export type ScoreTone = 'high' | 'mid' | 'low';
export type ScoreSize = 'sm' | 'md' | 'lg';

export interface ScoreBadgeProps {
  /** Match score from 0 to 100. */
  score: number;
  size?: ScoreSize;
  /** Show the trailing percent sign. Defaults to true. */
  showPercent?: boolean;
  /** Optional trailing word, e.g. "match". */
  suffix?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Map a 0-100 score to a colour tone. Scores 80+ are high (green), 60-79 are
 * mid (amber) and anything below 60 is low (orange). The numeric value is always
 * shown alongside the colour so colour is never the only signal.
 */
export function getScoreTone(score: number): ScoreTone {
  if (score >= 80) return 'high';
  if (score >= 60) return 'mid';
  return 'low';
}

const sizeMap: Record<ScoreSize, { text: TextVariant; padV: number; padH: number }> = {
  sm: { text: 'caption', padV: 2, padH: 8 },
  md: { text: 'label', padV: 4, padH: 10 },
  lg: { text: 'h3', padV: 6, padH: 14 },
};

const toneColors = (t: Theme, tone: ScoreTone) => {
  switch (tone) {
    case 'high':
      return { fg: t.colors.scoreHigh, bg: t.colors.scoreHighSoft };
    case 'mid':
      return { fg: t.colors.scoreMid, bg: t.colors.scoreMidSoft };
    default:
      return { fg: t.colors.scoreLow, bg: t.colors.scoreLowSoft };
  }
};

export function ScoreBadge({
  score,
  size = 'md',
  showPercent = true,
  suffix,
  style,
}: ScoreBadgeProps) {
  const theme = useTheme();
  const tone = getScoreTone(score);
  const { fg, bg } = toneColors(theme, tone);
  const cfg = sizeMap[size];
  const rounded = Math.round(score);
  const label = `${rounded}${showPercent ? '%' : ''}${suffix ? ` ${suffix}` : ''}`;

  return (
    <View
      accessibilityLabel={`Match score ${label}`}
      style={[
        styles.badge,
        {
          backgroundColor: bg,
          borderRadius: theme.radius.round,
          paddingVertical: cfg.padV,
          paddingHorizontal: cfg.padH,
        },
        style,
      ]}
    >
      <AppText variant={cfg.text} weight="bold" style={{ color: fg }}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
});