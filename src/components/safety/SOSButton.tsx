import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Pressable,
  View,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
  type LayoutChangeEvent,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from '@/components/ui/AppText';

export interface SOSButtonProps {
  /** Fires once the hold completes. */
  onTriggered: () => void;
  /** How long the press must be held, in ms. Defaults to 3000 (3 seconds). */
  holdMs?: number;
  label?: string;
  hintLabel?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Hold-to-send SOS control. The button only triggers after the press is held for
 * `holdMs` (default 3s); releasing early cancels it. A filling overlay gives
 * live feedback on how long is left to hold.
 *
 * This intentionally uses a plain interval rather than a native gesture so the
 * behaviour is identical across Expo Go and development builds.
 */
export function SOSButton({
  onTriggered,
  holdMs = 3000,
  label = 'Hold to send SOS',
  hintLabel = 'Release to cancel',
  style,
}: SOSButtonProps) {
  const theme = useTheme();

  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [width, setWidth] = useState(0);

  const startRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const doneRef = useRef(false);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const startHold = useCallback(() => {
    if (doneRef.current) return;
    startRef.current = Date.now();
    setHolding(true);
    clearTimer();

    timerRef.current = setInterval(() => {
      const started = startRef.current ?? Date.now();
      const next = Math.min(1, (Date.now() - started) / holdMs);
      setProgress(next);
      if (next >= 1) {
        clearTimer();
        doneRef.current = true;
        setHolding(false);
        onTriggered();
      }
    }, 40);
  }, [clearTimer, holdMs, onTriggered]);

  const endHold = useCallback(() => {
    if (doneRef.current) return;
    clearTimer();
    startRef.current = null;
    setHolding(false);
    setProgress(0);
  }, [clearTimer]);

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    setWidth(e.nativeEvent.layout.width);
  }, []);

  const remaining = Math.max(0, Math.ceil(((1 - progress) * holdMs) / 1000));

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={hintLabel}
      onPressIn={startHold}
      onPressOut={endHold}
      onLayout={onLayout}
      style={[
        styles.base,
        {
          backgroundColor: theme.colors.danger,
          borderRadius: theme.radius.lg,
          height: 60,
        },
        style,
      ]}
    >
      <View
        pointerEvents="none"
        style={[
          styles.fill,
          { width: width * progress, backgroundColor: 'rgba(255,255,255,0.28)' },
        ]}
      />

      <View style={styles.content}>
        <Ionicons name="warning" size={22} color={theme.colors.textOnPrimary} />
        <View style={styles.textCol}>
          <AppText variant="body" weight="bold" style={{ color: theme.colors.textOnPrimary }}>
            {holding && remaining > 0 ? `Keep holding… ${remaining}s` : label}
          </AppText>
          {holding ? (
            <AppText variant="caption" style={{ color: theme.colors.textOnPrimary }}>
              {hintLabel}
            </AppText>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: {
    marginLeft: 10,
    alignItems: 'center',
  },
});