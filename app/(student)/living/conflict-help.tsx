import { ScrollView, StyleSheet, Linking } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, Card, ListItem, Button } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';

const TIPS = [
  'Talk calmly, in person, at a neutral time',
  'Agree on quiet hours and guest rules',
  'Split chores fairly and rotate them',
  'Use a poll to decide shared questions',
  'Revisit the agreement if things change',
];

export default function ConflictHelp() {
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Conflict help" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content}>
        <AppText variant="h3">Try these steps</AppText>
        {TIPS.map((tip, index) => (
          <Card key={tip}>
            <AppText variant="bodySm">
              {index + 1}. {tip}
            </AppText>
          </Card>
        ))}

        <Card padded={false} style={styles.card}>
          <ListItem
            title="Contact support"
            description="support@hostelsync.app"
            iconName="mail-outline"
            chevron
            onPress={() => Linking.openURL('mailto:support@hostelsync.app')}
          />
        </Card>

        <Button title="Back to living" variant="outline" onPress={() => router.replace('/living')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 12, paddingBottom: 40 },
  card: { overflow: 'hidden' },
});