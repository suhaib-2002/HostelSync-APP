import { View, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { AppText } from '@/components/ui/AppText';
import { theme } from '@/theme';

const SIZE = 112;
const RADIUS = 48;
const LENGTH = 2 * Math.PI * RADIUS;

/** Compatibility score ring, drawn for use on the indigo hero card. */
export function ScoreRing({ score }: { score: number }) {
  const filled = (LENGTH * Math.max(0, Math.min(100, score))) / 100;
  return (
    <View style={styles.wrap} accessibilityLabel={`Match score ${Math.round(score)} percent`}>
      <Svg width={SIZE} height={SIZE}>
        <Circle cx={56} cy={56} r={RADIUS} stroke="#3B3580" strokeWidth={10} fill="none" />
        <Circle
          cx={56}
          cy={56}
          r={RADIUS}
          stroke={theme.colors.accent}
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={`${filled} ${LENGTH}`}
          rotation={-90}
          origin="56, 56"
          fill="none"
        />
      </Svg>
      <View style={styles.label}>
        <AppText variant="h2" color="inverse">
          {Math.round(score)}%
        </AppText>
        <AppText variant="caption" style={{ color: theme.colors.primaryMuted }}>
          match
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { width: SIZE, height: SIZE },
  label: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
});
