import { StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, EmptyState } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';

export default function Blocked() {
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Blocked users" onBack={() => router.back()} />
      <EmptyState
        icon="ban-outline"
        title="No blocked users"
        message="People you block will appear here and won't be able to contact you."
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
});