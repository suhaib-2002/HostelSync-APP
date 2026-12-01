import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import {
  StyleSheet,
  Animated as RNAnimated,
  Easing,
  Pressable,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from './AppText';

export type ToastVariant = 'info' | 'success' | 'error' | 'warning';

export interface ToastMessage {
  id: string;
  message: string;
  variant: ToastVariant;
  duration?: number;
}

interface ToastContextValue {
  showToast: (message: string, variant?: ToastVariant, duration?: number) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within <ToastProvider>');
  return ctx;
}

/**
 * Lightweight, provider-backed toast. Shows a floating pill near the bottom
 * that auto-dismisses. One toast visible at a time (latest wins).
 */
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [translateY] = useState(() => new RNAnimated.Value(120));
  const [opacity] = useState(() => new RNAnimated.Value(0));
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hide = useCallback(() => {
    RNAnimated.parallel([
      RNAnimated.timing(translateY, {
        toValue: 120,
        duration: theme.durations.base,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
      RNAnimated.timing(opacity, {
        toValue: 0,
        duration: theme.durations.fast,
        useNativeDriver: true,
      }),
    ]).start(() => setToast(null));
  }, [opacity, translateY, theme.durations]);

  const showToast = useCallback(
    (message: string, variant: ToastVariant = 'info', duration = 2600) => {
      if (timer.current) clearTimeout(timer.current);
      setToast({ id: String(Date.now()), message, variant, duration });
      translateY.setValue(120);
      opacity.setValue(0);
      RNAnimated.parallel([
        RNAnimated.timing(translateY, {
          toValue: 0,
          duration: theme.durations.base,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        RNAnimated.timing(opacity, {
          toValue: 1,
          duration: theme.durations.fast,
          useNativeDriver: true,
        }),
      ]).start();
      timer.current = setTimeout(hide, duration);
    },
    [hide, opacity, translateY, theme.durations],
  );

  const ctx = useMemo(() => ({ showToast }), [showToast]);

  const iconMap: Record<ToastVariant, keyof typeof Ionicons.glyphMap> = {
    info: 'information-circle',
    success: 'checkmark-circle',
    error: 'close-circle',
    warning: 'warning',
  };

  const colorFor: Record<ToastVariant, string> = {
    info: theme.colors.text,
    success: theme.colors.success,
    error: theme.colors.danger,
    warning: theme.colors.warning,
  };

  return (
    <ToastContext.Provider value={ctx}>
      {children}
      {toast ? (
        <RNAnimated.View
          pointerEvents="box-none"
          style={[
            styles.wrapper,
            {
              bottom: Math.max(insets.bottom, 16) + 24,
              transform: [{ translateY }],
              opacity,
            },
          ]}
        >
          <Pressable onPress={hide} style={styles.inner}>
            <Ionicons name={iconMap[toast.variant]} size={18} color={colorFor[toast.variant]} />
            <AppText variant="bodySm" style={styles.msg} numberOfLines={2}>
              {toast.message}
            </AppText>
          </Pressable>
        </RNAnimated.View>
      ) : null}
    </ToastContext.Provider>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
    alignItems: 'center',
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: 420,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    boxShadow: '0px 6px 20px -4px rgba(33, 28, 84, 0.22)',
  },
  msg: {
    marginLeft: 8,
    flexShrink: 1,
  },
});