import type { ReactNode } from 'react';
import { Pressable, View, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { AppText } from '@/components/ui/AppText';
import { theme } from '@/theme';

/** react-native-maps has no web support, so the web preview lists the pins. */
export function MapView({ style, children }: { style?: StyleProp<ViewStyle>; children?: ReactNode; initialRegion?: unknown }) {
  return (
    <View style={[styles.map, style]}>
      <AppText variant="caption" color="muted">
        The map is shown on phones.
      </AppText>
      {children}
    </View>
  );
}

export function Marker({ title, onPress }: { coordinate: unknown; title?: string; description?: string; onPress?: () => void; onCalloutPress?: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={styles.pin}>
      <AppText variant="caption" color="inverse">
        {title}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  map: { backgroundColor: theme.colors.successSoft, alignItems: 'center', justifyContent: 'center', gap: 8, padding: 12 },
  pin: { backgroundColor: theme.colors.primary, borderRadius: 99, paddingHorizontal: 14, paddingVertical: 8 },
});
