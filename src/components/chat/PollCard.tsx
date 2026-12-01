import { View, Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';
import { Card, AppText } from '@/components/ui';

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface PollCardProps {
  question: string;
  options: PollOption[];
  totalVotes?: number;
  selectedId?: string | null;
  status?: 'open' | 'closed';
  onOptionPress?: (id: string) => void;
  onViewResults?: () => void;
  style?: StyleProp<ViewStyle>;
}

/**
 * Poll card shown inside a conversation (quiet hours, guest rules, visit day,
 * ...). Each option renders a live vote bar; the chosen option is highlighted.
 */
export function PollCard({
  question,
  options,
  totalVotes,
  selectedId,
  status = 'open',
  onOptionPress,
  onViewResults,
  style,
}: PollCardProps) {
  const theme = useTheme();
  const total = totalVotes ?? options.reduce((sum, o) => sum + o.votes, 0);
  const isOpen = status === 'open';

  return (
    <Card style={style}>
      <View style={styles.header}>
        <Ionicons name="stats-chart-outline" size={18} color={theme.colors.primary} />
        <AppText variant="label" style={styles.question} numberOfLines={2}>
          {question}
        </AppText>
      </View>

      <View style={styles.options}>
        {options.map((opt) => {
          const pct = total > 0 ? Math.round((opt.votes / total) * 100) : 0;
          const selected = selectedId === opt.id;

          return (
            <Pressable
              key={opt.id}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              disabled={!isOpen || !onOptionPress}
              onPress={() => onOptionPress?.(opt.id)}
              style={(state) => [
                styles.option,
                {
                  borderColor: selected ? theme.colors.primary : theme.colors.border,
                  backgroundColor: selected ? theme.colors.primarySoft : theme.colors.surface,
                  borderRadius: theme.radius.md,
                  borderWidth: 1,
                  opacity: !isOpen && !selected ? 0.75 : state.pressed ? 0.85 : 1,
                },
              ]}
            >
              <View
                style={[
                  styles.fill,
                  { width: `${pct}%`, backgroundColor: selected ? theme.colors.primary : theme.colors.surfaceSunken },
                ]}
              />
              <View style={styles.optionContent}>
                <AppText variant="bodySm" weight={selected ? 'semibold' : 'regular'} numberOfLines={1} style={styles.optionLabel}>
                  {opt.label}
                </AppText>
                <AppText variant="caption" color="muted">
                  {pct}%
                </AppText>
              </View>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.footer}>
        <AppText variant="caption" color="muted">
          {total} {total === 1 ? 'vote' : 'votes'}
          {isOpen ? '' : ' · Closed'}
        </AppText>
        {onViewResults ? (
          <Pressable
            accessibilityRole="button"
            onPress={onViewResults}
            hitSlop={6}
            style={(state) => [styles.resultsBtn, { opacity: state.pressed ? 0.7 : 1 }]}
          >
            <AppText variant="label" color="primary">
              View results
            </AppText>
            <Ionicons name="chevron-forward" size={14} color={theme.colors.primary} />
          </Pressable>
        ) : null}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  question: {
    flex: 1,
    marginLeft: 8,
  },
  options: {
    gap: 8,
  },
  option: {
    overflow: 'hidden',
  },
  fill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    opacity: 0.18,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  optionLabel: {
    flex: 1,
    marginRight: 8,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  resultsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});