import { useEffect } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, Card, ListItem } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchContacts } from '@/store/slices/safetySlice';
import { useTheme } from '@/hooks/use-theme';

export default function SafetyHub() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const sos = useAppSelector((s) => s.safety.sos);
  const contacts = useAppSelector((s) => s.safety.contacts);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Safety" onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content}>
        {sos?.status === 'active' ? (
          <Card style={[styles.activeCard, { borderColor: theme.colors.danger }]}>
            <AppText weight="bold" color="danger">
              SOS active — help is on the way
            </AppText>
          </Card>
        ) : null}

        <Card padded={false} style={styles.card}>
          <ListItem
            title="SOS emergency"
            description="Hold to alert your trusted contacts"
            iconName="warning-outline"
            danger
            chevron
            onPress={() => router.push('/safety/sos')}
          />
          <ListItem
            title="Trusted contacts"
            description={contacts.length > 0 ? `${contacts.length} saved` : 'None added yet'}
            iconName="people-outline"
            chevron
            onPress={() => router.push('/safety/contacts')}
          />
          <ListItem
            title="Blocked users"
            iconName="ban-outline"
            chevron
            onPress={() => router.push('/safety/blocked')}
          />
          <ListItem
            title="Report a user or listing"
            iconName="flag-outline"
            chevron
            onPress={() => router.push('/safety/report')}
          />
        </Card>

        <AppText variant="caption" color="muted">
          Your safety data is only shared with the people you trust.
        </AppText>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 16, gap: 16, paddingBottom: 40 },
  card: { overflow: 'hidden' },
  activeCard: { borderWidth: 1 },
});