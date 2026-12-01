import { ScrollView, StyleSheet, Linking } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, Card, ListItem } from '@/components/ui';
import { useTheme } from '@/hooks/use-theme';

export default function Help() {
  const theme = useTheme();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Help & about" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Card>
          <AppText variant="h3">HostelSync</AppText>
          <AppText variant="caption" color="muted">
            Version 1.0.0
          </AppText>
          <AppText variant="bodySm" color="muted" style={styles.mt}>
            Find compatible roommates and safe hostels near campus.
          </AppText>
        </Card>

        <Card padded={false} style={styles.card}>
          <ListItem
            title="Contact support"
            description="support@hostelsync.app"
            iconName="mail-outline"
            chevron
            onPress={() => Linking.openURL('mailto:support@hostelsync.app')}
          />
          <ListItem title="Privacy policy" iconName="document-text-outline" chevron onPress={() => {}} />
          <ListItem title="Terms of service" iconName="document-text-outline" chevron onPress={() => {}} />
        </Card>

        <AppText variant="h3">FAQs</AppText>

        <Card>
          <AppText variant="bodySm" weight="semibold">
            How are matches calculated?
          </AppText>
          <AppText variant="caption" color="muted" style={styles.mt}>
            We compare lifestyle preferences, deal-breakers and schedules to score compatibility.
          </AppText>
        </Card>

        <Card>
          <AppText variant="bodySm" weight="semibold">
            Is my phone number visible?
          </AppText>
          <AppText variant="caption" color="muted" style={styles.mt}>
            No. It is only shared once you both accept a connection.
          </AppText>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 16, paddingBottom: 40 },
  card: { overflow: 'hidden' },
  mt: { marginTop: 8 },
});