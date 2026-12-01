import { useEffect } from 'react';
import { Provider } from 'react-redux';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { store } from '@/store';
import { ToastProvider } from '@/components/ui';
import { SosGlobalBanner } from '@/components/safety';
import { loadToken } from '@/services';

export default function RootLayout() {
  useEffect(() => {
    void loadToken();
  }, []);

  return (
    <Provider store={store}>
      <GestureHandlerRootView style={styles.flex}>
        <SafeAreaProvider>
          <ToastProvider>
            <StatusBar style="dark" />
            <Stack screenOptions={{ headerShown: false }} />
            <SosGlobalBanner />
          </ToastProvider>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </Provider>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
});