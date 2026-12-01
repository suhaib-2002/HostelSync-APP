import { View, Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from './AppText';

export interface DocumentUploadCardProps {
  label: string;
  description?: string;
  /** Existing file name once uploaded. */
  fileName?: string;
  uploaded?: boolean;
  required?: boolean;
  error?: string;
  onPress?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
}

/**
 * Tap-to-upload card used by student and owner verification for ID / ownership
 * documents. Dashed border when empty, solid success styling once uploaded.
 */
export function DocumentUploadCard({
  label,
  description,
  fileName,
  uploaded = false,
  required = false,
  error,
  onPress,
  containerStyle,
}: DocumentUploadCardProps) {
  const theme = useTheme();

  const borderColor = error
    ? theme.colors.danger
    : uploaded
      ? theme.colors.success
      : theme.colors.borderStrong;

  const iconName: keyof typeof Ionicons.glyphMap = uploaded
    ? 'checkmark-circle'
    : error
      ? 'alert-circle-outline'
      : 'cloud-upload-outline';
  const iconColor = error
    ? theme.colors.danger
    : uploaded
      ? theme.colors.success
      : theme.colors.primary;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !onPress }}
      disabled={!onPress}
      onPress={onPress}
      style={(state) => [
        styles.card,
        {
          borderColor,
          borderStyle: uploaded || error ? 'solid' : 'dashed',
          borderWidth: 1.5,
          borderRadius: theme.radius.lg,
          backgroundColor: theme.colors.surface,
          opacity: state.pressed ? 0.85 : 1,
        },
        containerStyle,
      ]}
    >
      <View style={[styles.iconWrap, { backgroundColor: theme.colors.surfaceAlt, borderRadius: theme.radius.round }]}>
        <Ionicons name={iconName} size={24} color={iconColor} />
      </View>

      <View style={styles.textCol}>
        <View style={styles.titleRow}>
          <AppText variant="label" numberOfLines={1}>
            {label}
          </AppText>
          {required ? (
            <AppText variant="caption" color="danger">
              {' *'}
            </AppText>
          ) : null}
        </View>
        {fileName ? (
          <AppText variant="caption" color={uploaded ? 'success' : 'muted'} numberOfLines={1}>
            {fileName}
          </AppText>
        ) : description ? (
          <AppText variant="caption" color="muted" numberOfLines={2}>
            {description}
          </AppText>
        ) : null}
        {error ? (
          <AppText variant="caption" color="danger" style={styles.error}>
            {error}
          </AppText>
        ) : null}
      </View>

      <Ionicons name="chevron-forward" size={18} color={theme.colors.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
  },
  iconWrap: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: {
    flex: 1,
    marginLeft: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  error: {
    marginTop: 2,
  },
});