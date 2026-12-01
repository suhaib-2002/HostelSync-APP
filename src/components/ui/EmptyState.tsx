import { View, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from './AppText';
import { Button } from './Button';

export interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
  variant?: 'default' | 'error';
}

export function EmptyState({
  icon = 'file-tray-outline',
  title,
  message,
  actionLabel,
  onAction,
  containerStyle,
  variant = 'default',
}: EmptyStateProps) {
  const theme = useTheme();
  const isError = variant === 'error';
  const iconColor = isError ? theme.colors.danger : theme.colors.primary;

  return (
    <View style={[styles.container, containerStyle]}>
      <View
        style={[
          styles.iconWrap,
          {
            backgroundColor: isError ? theme.colors.dangerSoft : theme.colors.primarySoft,
            borderRadius: theme.radius.round,
            width: 80,
            height: 80,
          },
        ]}
      >
        <Ionicons name={icon} size={36} color={iconColor} />
      </View>

      <AppText variant="h3" align="center" style={styles.title}>
        {title}
      </AppText>

      {message ? (
        <AppText variant="bodySm" color="muted" align="center" style={styles.message}>
          {message}
        </AppText>
      ) : null}

      {actionLabel && onAction ? (
        <View style={styles.actionWrap}>
          <Button title={actionLabel} onPress={onAction} size="md" />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: { marginBottom: 8 },
  message: { marginBottom: 20, maxWidth: 320 },
  actionWrap: { marginTop: 4 },
});