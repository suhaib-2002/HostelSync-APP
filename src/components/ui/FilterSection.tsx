import React, { useState } from 'react';
import { View, Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from './AppText';

export interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
  description?: string;
  /** Optional action on the right, e.g. "Clear" / "Reset". */
  actionLabel?: string;
  onAction?: () => void;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
}

/**
 * Labelled group used inside filter screens. Optionally collapsible with an
 * inline action (e.g. reset this section) so long filter sheets stay scannable.
 */
export function FilterSection({
  title,
  children,
  description,
  actionLabel,
  onAction,
  collapsible = false,
  defaultExpanded = true,
  containerStyle,
}: FilterSectionProps) {
  const theme = useTheme();
  const [expanded, setExpanded] = useState(defaultExpanded);
  const showBody = collapsible ? expanded : true;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.surface,
          borderRadius: theme.radius.lg,
          borderWidth: 1,
          borderColor: theme.colors.border,
        },
        containerStyle,
      ]}
    >
      <Pressable
        accessibilityRole={collapsible ? 'button' : undefined}
        accessibilityState={collapsible ? { expanded } : undefined}
        disabled={!collapsible}
        onPress={collapsible ? () => setExpanded((v) => !v) : undefined}
        style={styles.header}
      >
        <View style={styles.headerText}>
          <AppText variant="label">{title}</AppText>
          {description ? (
            <AppText variant="caption" color="muted" style={styles.description}>
              {description}
            </AppText>
          ) : null}
        </View>

        <View style={styles.headerRight}>
          {actionLabel && onAction ? (
            <Pressable
              accessibilityRole="button"
              onPress={onAction}
              hitSlop={8}
              style={(state) => [styles.action, { opacity: state.pressed ? 0.6 : 1 }]}
            >
              <AppText variant="label" color="primary">
                {actionLabel}
              </AppText>
            </Pressable>
          ) : null}

          {collapsible ? (
            <Ionicons
              name={expanded ? 'chevron-up' : 'chevron-down'}
              size={18}
              color={theme.colors.textMuted}
              style={styles.chevron}
            />
          ) : null}
        </View>
      </Pressable>

      {showBody ? <View style={styles.body}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerText: {
    flex: 1,
  },
  description: {
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },
  action: {
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  chevron: {
    marginLeft: 8,
  },
  body: {
    marginTop: 12,
  },
});