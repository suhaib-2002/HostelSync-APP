import { useEffect, useState } from 'react';
import { View, StyleSheet, Animated as RNAnimated, Easing, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

export interface SkeletonProps {
  width?: number | `${number}%`;
  height?: number;
  borderRadius?: number;
  containerStyle?: StyleProp<ViewStyle>;
}

/**
 * Shimmering placeholder used while content loads. Pairs with list skeletons
 * to give each screen a polished loading state.
 */
export function Skeleton({ width = '100%', height = 16, borderRadius, containerStyle }: SkeletonProps) {
  const theme = useTheme();
  const [shimmer] = useState(() => new RNAnimated.Value(0));

  useEffect(() => {
    const loop = RNAnimated.loop(
      RNAnimated.timing(shimmer, {
        toValue: 1,
        duration: 900,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [shimmer]);

  const opacity = shimmer.interpolate({ inputRange: [0, 1], outputRange: [0.5, 0.9] });

  return (
    <RNAnimated.View
      style={[
        {
          width,
          height,
          borderRadius: borderRadius ?? theme.radius.sm,
          backgroundColor: theme.colors.surfaceSunken,
          opacity,
        },
        containerStyle,
      ]}
    />
  );
}

export function SkeletonList({ count = 3, itemHeight = 72 }: { count?: number; itemHeight?: number }) {
  const theme = useTheme();
  return (
    <View style={{ gap: theme.spacing.md }}>
      {Array.from({ length: count }).map((_, i) => (
        <View
          key={i}
          style={[
            styles.cardSkeleton,
            {
              backgroundColor: theme.colors.surface,
              borderRadius: theme.radius.lg,
              borderWidth: 1,
              borderColor: theme.colors.border,
              height: itemHeight,
            },
          ]}
        >
          <Skeleton width={48} height={48} borderRadius={theme.radius.round} />
          <View style={{ flex: 1, gap: 8 }}>
            <Skeleton width="70%" height={14} />
            <Skeleton width="40%" height={12} />
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  cardSkeleton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
});