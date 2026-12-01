import { View, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/use-theme';
import { AppText } from '@/components/ui';

export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';

export interface ChatBubbleProps {
  text: string;
  /** Align right and use the accent colour when true. */
  own?: boolean;
  timestamp?: string;
  status?: MessageStatus;
  style?: StyleProp<ViewStyle>;
}

const statusIcon: Record<MessageStatus, keyof typeof Ionicons.glyphMap> = {
  sending: 'time-outline',
  sent: 'checkmark',
  delivered: 'checkmark-done',
  read: 'checkmark-done',
};

/**
 * Single chat message bubble. Own messages align right in the accent colour
 * with delivery ticks; others align left on a neutral surface.
 */
export function ChatBubble({
  text,
  own = false,
  timestamp,
  status,
  style,
}: ChatBubbleProps) {
  const theme = useTheme();

  const bg = own ? theme.colors.primary : theme.colors.surfaceAlt;
  const fg = own ? theme.colors.textOnPrimary : theme.colors.text;
  const metaColor = own ? 'rgba(255,255,255,0.85)' : theme.colors.textMuted;
  const tickColor = status === 'read' ? theme.colors.primary : metaColor;

  return (
    <View style={[styles.row, own ? styles.rowOwn : styles.rowOther, style]}>
      <View
        style={[
          styles.bubble,
          {
            backgroundColor: bg,
            borderBottomLeftRadius: own ? theme.radius.lg : theme.radius.sm,
            borderBottomRightRadius: own ? theme.radius.sm : theme.radius.lg,
          },
        ]}
      >
        <AppText variant="body" style={{ color: fg }}>
          {text}
        </AppText>

        {(timestamp || status) && (
          <View style={styles.metaRow}>
            <AppText variant="caption" style={{ color: metaColor }}>
              {timestamp}
            </AppText>
            {status ? (
              <Ionicons
                name={statusIcon[status]}
                size={13}
                color={tickColor}
                style={styles.tick}
              />
            ) : null}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    marginVertical: 4,
  },
  rowOwn: {
    justifyContent: 'flex-end',
  },
  rowOther: {
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: '78%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  tick: {
    marginLeft: 3,
  },
});