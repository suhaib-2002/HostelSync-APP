import React from 'react';
import { View, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from './AppText';

export interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  backLabel?: string;
  right?: React.ReactNode;
  showBack?: boolean;
  large?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
}

/**
 * Consistent screen title area with optional back navigation and a right slot
 * (used for the SOS shield, actions, etc).
 */
export function ScreenHeader({
  title,
  subtitle,
  onBack,
  backLabel,
  right,
  showBack,
  large = false,
  containerStyle,
}: ScreenHeaderProps) {
  const theme = useTheme();
  const renderBack = showBack ?? Boolean(onBack);

  return (
    <SafeAreaView edges={['top']} style={[styles.safe, containerStyle]}>
      <View style={styles.row}>
        {renderBack ? (
          <Ionicons.Button
            name="chevron-back"
            size={24}
            color={theme.colors.text}
            onPress={onBack}
            accessibilityLabel={backLabel ?? 'Go back'}
            style={styles.backBtn}
          />
        ) : null}
        <View style={styles.textCol}>
          <AppText variant={large ? 'h2' : 'h3'} numberOfLines={1}>
            {title}
          </AppText>
          {subtitle ? (
            <AppText variant="caption" color="muted" style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </AppText>
          ) : null}
        </View>
        {right ? <View style={styles.right}>{right}</View> : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: '#FFFFFF',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    minHeight: 56,
  },
  backBtn: {
    marginLeft: -8,
    marginRight: 4,
    padding: 4,
  },
  textCol: { flex: 1 },
  subtitle: { marginTop: 2 },
  right: { marginLeft: 8 },
});