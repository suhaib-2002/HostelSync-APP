import { View, StyleSheet } from 'react-native';
import Svg, { Polygon, Text as SvgText } from 'react-native-svg';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { LIFESTYLE_AXES, lifestyleValues } from '@/utils/lifestyle';
import { theme } from '@/theme';
import type { LifestylePreferences } from '@/types';

const CX = 150;
const CY = 112;
const R = 80;

const point = (index: number, radius: number) => {
  const angle = ((-90 + (index * 360) / LIFESTYLE_AXES.length) * Math.PI) / 180;
  return [CX + radius * Math.cos(angle), CY + radius * Math.sin(angle)];
};

const shape = (values: number[]) =>
  values.map((v, i) => point(i, 16 + v * (R - 16)).join(',')).join(' ');

export interface LifestyleGraphProps {
  mine: LifestylePreferences;
  theirs: LifestylePreferences;
  theirName: string;
}

/** Radar chart comparing your lifestyle (solid) with a match (dashed). */
export function LifestyleGraph({ mine, theirs, theirName }: LifestyleGraphProps) {
  return (
    <Card>
      <AppText variant="h3">Lifestyle graph</AppText>
      <Svg width="100%" height={230} viewBox="0 0 300 230" accessibilityLabel="Lifestyle comparison graph">
        {[R, R / 2].map((r) => (
          <Polygon
            key={r}
            points={LIFESTYLE_AXES.map((_, i) => point(i, r).join(',')).join(' ')}
            fill="none"
            stroke={theme.colors.surfaceSunken}
          />
        ))}
        <Polygon points={shape(lifestyleValues(mine))} fill="#4F46C8" fillOpacity={0.18} stroke="#4F46C8" strokeWidth={2} />
        <Polygon
          points={shape(lifestyleValues(theirs))}
          fill="none"
          stroke={theme.colors.success}
          strokeWidth={2}
          strokeDasharray="5 4"
        />
        {LIFESTYLE_AXES.map((label, i) => {
          const [x, y] = point(i, R + 20);
          return (
            <SvgText key={label} x={x} y={y + 4} fontSize={11} fontFamily={theme.fonts.medium} fill={theme.colors.textMuted} textAnchor="middle">
              {label}
            </SvgText>
          );
        })}
      </Svg>
      <View style={styles.legend}>
        <AppText variant="caption" weight="heavy" style={{ color: '#4F46C8' }}>
          Solid: you
        </AppText>
        <AppText variant="caption" weight="heavy" color="success">
          Dashed: {theirName}
        </AppText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  legend: { flexDirection: 'row', gap: 16 },
});
