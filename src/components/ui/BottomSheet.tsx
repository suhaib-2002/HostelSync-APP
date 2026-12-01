import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Pressable,
  StyleSheet,
  Animated as RNAnimated,
  Easing,
  Dimensions,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from './AppText';

export interface BottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  heightRatio?: number;
  containerStyle?: StyleProp<ViewStyle>;
  showHandle?: boolean;
}

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

/**
 * Modal bottom sheet with slide-up animation. Reused for connect requests,
 * poll creation, quick actions, etc.
 */
export function BottomSheet({
  visible,
  onClose,
  title,
  children,
  heightRatio = 0.5,
  containerStyle,
  showHandle = true,
}: BottomSheetProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const [translateY] = useState(() => new RNAnimated.Value(SCREEN_HEIGHT));
  const [opacity] = useState(() => new RNAnimated.Value(0));
  const sheetHeight = Math.min(SCREEN_HEIGHT * heightRatio, SCREEN_HEIGHT - 80);

  useEffect(() => {
    if (visible) {
      RNAnimated.parallel([
        RNAnimated.timing(translateY, {
          toValue: SCREEN_HEIGHT - sheetHeight,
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
    } else {
      RNAnimated.parallel([
        RNAnimated.timing(translateY, {
          toValue: SCREEN_HEIGHT,
          duration: theme.durations.base,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
        RNAnimated.timing(opacity, {
          toValue: 0,
          duration: theme.durations.fast,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible, sheetHeight, translateY, opacity, theme.durations]);

  return (
    <Modal visible={visible} transparent animationType="none" onRequestClose={onClose}>
      <RNAnimated.View style={[StyleSheet.absoluteFill, { opacity }]}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <RNAnimated.View
          style={[
            styles.sheet,
            {
              height: sheetHeight,
              backgroundColor: theme.colors.surface,
              borderTopLeftRadius: theme.radius.xl,
              borderTopRightRadius: theme.radius.xl,
              paddingBottom: Math.max(insets.bottom, theme.spacing.lg),
              transform: [{ translateY }],
            },
            containerStyle,
          ]}
        >
          {showHandle ? (
            <View style={styles.handleWrap}>
              <View style={[styles.handle, { backgroundColor: theme.colors.surfaceSunken }]} />
            </View>
          ) : null}
          {title ? (
            <View style={styles.titleWrap}>
              <AppText variant="h3">{title}</AppText>
            </View>
          ) : null}
          <View style={styles.content}>{children}</View>
        </RNAnimated.View>
      </RNAnimated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(22, 18, 60, 0.45)',
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  handleWrap: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 6,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  titleWrap: {
    paddingHorizontal: 24,
    paddingBottom: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
  },
});