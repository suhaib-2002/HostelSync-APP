import { View, Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from '@/components/ui/AppText';

export interface SOSBannerProps {
  /** Called when the user taps "I am safe". */
  onSafePress?: () => void;
  message?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Persistent red banner shown above every screen while an SOS is active. It
 * stays visible until the user taps "I am safe", which is the only way to clear
 * the active state.
 */
export function SOSBanner({
  onSafePress,
  message = 'Your trusted contacts have been alerted.',
  style,
}: SOSBannerProps) {
  const theme = useTheme();

  return (
    <View
      accessibilityLiveRegion="assertive"
      style={[
        styles.container,
        { backgroundColor: theme.colors.danger, paddingHorizontal: theme.spacing.lg },
        style,
      ]}
    >
      <View style={styles.row}>
        <View style={styles.pulseWrap}>
          <View style={[styles.pulseRing, { backgroundColor: theme.colors.danger }]} />
          <View style={[styles.dot, { backgroundColor: theme.colors.textOnPrimary }]} />
        </View>

        <View style={styles.textCol}>
          <AppText variant="label" style={{ color: theme.colors.textOnPrimary }}>
            SOS active
          </AppText>
          <AppText variant="caption" style={{ color: theme.colors.textOnPrimary }} numberOfLines={1}>
            {message}
          </AppText>
        </View>

        {onSafePress ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="I am safe"
            onPress={onSafePress}
            style={(state) => [
              styles.safeBtn,
              {
                backgroundColor: theme.colors.textOnPrimary,
                opacity: state.pressed ? 0.85 : 1,
                borderRadius: theme.radius.round,
              },
            ]}
          >
            <AppText variant="caption" weight="bold" style={{ color: theme.colors.danger }}>
              I am safe
            </AppText>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pulseWrap: {
    width: 18,
    height: 18,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRing: {
    position: 'absolute',
    width: 18,
    height: 18,
    borderRadius: 9,
    opacity: 0.35,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  textCol: {
    flex: 1,
  },
  safeBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginLeft: 8,
  },
});