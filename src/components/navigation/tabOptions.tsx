import { View, StyleSheet, type ColorValue } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '@/theme';

type IconName = keyof typeof Ionicons.glyphMap;

/** Shared look for the student and owner bottom bars. */
export const tabScreenOptions = {
  headerShown: false,
  tabBarActiveTintColor: theme.colors.primary,
  tabBarInactiveTintColor: theme.colors.textMuted,
  tabBarStyle: {
    backgroundColor: theme.colors.surface,
    borderTopColor: theme.colors.border,
    height: 76,
    paddingTop: 6,
    paddingBottom: 12,
    overflow: 'visible' as const,
  },
  tabBarLabelStyle: { fontSize: 11, fontFamily: theme.fonts.heavy },
};

export function tabIcon(name: IconName) {
  function TabIcon({ color, focused }: { color: ColorValue; focused: boolean }) {
    return (
      <View style={[styles.icon, focused && styles.iconOn]}>
        <Ionicons name={name} size={20} color={color as string} />
      </View>
    );
  }
  return TabIcon;
}

/** Raised apricot button in the middle of the student bar. */
export function centerTabIcon(name: IconName) {
  function CenterTabIcon() {
    return (
      <View style={styles.center}>
        <Ionicons name={name} size={26} color={theme.colors.primary} />
      </View>
    );
  }
  return CenterTabIcon;
}

const styles = StyleSheet.create({
  icon: { width: 46, height: 28, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  iconOn: { backgroundColor: theme.colors.primarySoft },
  center: {
    position: 'absolute',
    top: -24,
    width: 58,
    height: 58,
    borderRadius: 20,
    borderWidth: 4,
    borderColor: theme.colors.surface,
    backgroundColor: theme.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
