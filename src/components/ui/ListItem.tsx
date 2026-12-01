import React from 'react';
import {
  Pressable,
  View,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from './AppText';

export interface ListItemProps {
  title: string;
  description?: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
  chevron?: boolean;
  onPress?: () => void;
  disabled?: boolean;
  iconName?: keyof typeof Ionicons.glyphMap;
  iconColor?: string;
  danger?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
}

export function ListItem({
  title,
  description,
  left,
  right,
  chevron,
  onPress,
  disabled,
  iconName,
  iconColor,
  danger,
  containerStyle,
}: ListItemProps) {
  const theme = useTheme();
  const resolvedIconColor = iconColor ?? (danger ? theme.colors.danger : theme.colors.textMuted);

  const content = (
    <View
      style={[
        styles.row,
        {
          paddingVertical: theme.spacing.md,
          minHeight: 56,
          opacity: disabled ? 0.5 : 1,
        },
        containerStyle,
      ]}
    >
      {left ??
        (iconName ? (
          <View
            style={[
              styles.iconWrap,
              {
                backgroundColor: danger ? theme.colors.dangerSoft : theme.colors.surfaceAlt,
                borderRadius: theme.radius.md,
                width: 40,
                height: 40,
              },
            ]}
          >
            <Ionicons name={iconName} size={20} color={resolvedIconColor} />
          </View>
        ) : null)}

      <View style={styles.textCol}>
        <AppText variant="body" weight="medium" color={danger ? 'danger' : 'default'}>
          {title}
        </AppText>
        {description ? (
          <AppText variant="caption" color="muted" style={styles.desc}>
            {description}
          </AppText>
        ) : null}
      </View>

      {right}

      {chevron ? (
        <Ionicons
          name="chevron-forward"
          size={18}
          color={theme.colors.textMuted}
          style={styles.chevron}
        />
      ) : null}
    </View>
  );

  if (!onPress) return content;

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={(state) => [state.pressed && styles.pressed]}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconWrap: {
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textCol: { flex: 1 },
  desc: { marginTop: 2 },
  chevron: { marginLeft: 8 },
  pressed: { opacity: 0.7 },
});