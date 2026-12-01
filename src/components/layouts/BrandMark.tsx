import { View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppText } from '@/components/ui/AppText';
import { theme } from '@/theme';

/** Logo, name and tagline, for use on the indigo background. */
export function BrandMark() {
  return (
    <View style={styles.wrap}>
      <View style={styles.tile}>
        <Ionicons name="home-outline" size={38} color={theme.colors.primary} />
      </View>
      <AppText variant="h1" color="inverse">
        HostelSync
      </AppText>
      <AppText variant="label" style={{ color: theme.colors.accent }}>
        Match well. Live easy. Stay safe.
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', gap: 12 },
  tile: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: theme.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
