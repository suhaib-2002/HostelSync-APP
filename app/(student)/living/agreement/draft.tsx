import { useEffect } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader, AppText, Card, Button, Skeleton } from '@/components/ui';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchLivingHub } from '@/store/slices/livingSlice';
import { useTheme } from '@/hooks/use-theme';

export default function AgreementDraft() {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const agreement = useAppSelector((s) => s.living.agreement);

  useEffect(() => {
    dispatch(fetchLivingHub());
  }, [dispatch]);

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScreenHeader title="Review agreement" onBack={() => router.back()} />
      {!agreement ? (
        <View style={styles.loading}>
          <Skeleton width="100%" height={200} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <AppText variant="h3">{agreement.title}</AppText>
          {agreement.terms.map((term, index) => (
            <Card key={index}>
              <AppText variant="bodySm">
                {index + 1}. {term}
              </AppText>
            </Card>
          ))}
          <Button
            title="Sign together"
            size="lg"
            fullWidth
            onPress={() => router.push('/living/agreement/sign')}
          />
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  loading: { padding: 16 },
  content: { padding: 16, gap: 12, paddingBottom: 40 },
});