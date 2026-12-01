import { useState, useCallback } from 'react';
import { View, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  runOnJS,
} from 'react-native-reanimated';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from './AppText';

export interface RangeSliderProps {
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  label?: string;
  formatValue?: (v: number) => string;
  containerStyle?: StyleProp<ViewStyle>;
}

/**
 * Single-handle slider built on Gesture Handler + Reanimated so the thumb
 * tracks smoothly without React re-renders per frame. Used for rent range and
 * distance filters.
 */
export function RangeSlider({
  min,
  max,
  step = 1,
  value,
  onChange,
  label,
  formatValue,
  containerStyle,
}: RangeSliderProps) {
  const theme = useTheme();
  const [trackWidth, setTrackWidth] = useState(0);

  const clamped = Math.min(Math.max(value, min), max);
  const ratio = max > min ? (clamped - min) / (max - min) : 0;
  const position = useSharedValue(ratio);
  position.value = ratio;

  const radius = 12; // half thumb height
  const effectiveWidth = Math.max(trackWidth - radius * 2, 0);
  const px = position.value * effectiveWidth + radius;

  const runChange = useCallback(
    (v: number) => {
      onChange(v);
    },
    [onChange],
  );

  const pan = Gesture.Pan()
    .onUpdate((e) => {
      const x = Math.min(Math.max(e.x, radius), trackWidth - radius);
      const r = trackWidth > 0 ? (x - radius) / Math.max(effectiveWidth, 1) : 0;
      const nextRatio = Math.min(Math.max(r, 0), 1);
      position.value = nextRatio;
      const raw = min + nextRatio * (max - min);
      const stepped = Math.round(raw / step) * step;
      runOnJS(runChange)(Math.min(Math.max(stepped, min), max));
    })
    .runOnJS(true);

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: px - radius }],
  }));

  const fillStyle = useAnimatedStyle(() => ({
    width: px - radius,
  }));

  const displayValue = formatValue ? formatValue(clamped) : String(clamped);

  return (
    <View style={containerStyle}>
      {label ? (
        <View style={styles.headerRow}>
          <AppText variant="label">{label}</AppText>
          <AppText variant="bodySm" color="primary" weight="semibold">
            {displayValue}
          </AppText>
        </View>
      ) : null}

      <View
        style={styles.trackWrap}
        onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width)}
      >
        <View
          style={[
            styles.track,
            {
              backgroundColor: theme.colors.surfaceSunken,
              borderRadius: theme.radius.round,
            },
          ]}
        >
          <Animated.View
            style={[
              {
                backgroundColor: theme.colors.primary,
                borderRadius: theme.radius.round,
                height: '100%',
              },
              fillStyle,
            ]}
          />
        </View>

        <GestureDetector gesture={pan}>
          <Animated.View style={[styles.thumbHitArea]}>
            <Animated.View
              style={[
                styles.thumb,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.primary,
                  boxShadow: '0px 2px 6px 0px rgba(15, 23, 42, 0.18)',
                },
                thumbStyle,
              ]}
            />
          </Animated.View>
        </GestureDetector>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  trackWrap: {
    height: 32,
    justifyContent: 'center',
  },
  track: {
    height: 6,
    width: '100%',
  },
  thumbHitArea: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'flex-start',
    width: 24,
  },
  thumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 3,
  },
});