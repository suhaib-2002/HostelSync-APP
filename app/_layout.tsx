import { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useFonts } from 'expo-font';
import {
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
  Manrope_800ExtraBold,
} from '@expo-google-fonts/manrope';
import { Sora_700Bold } from '@expo-google-fonts/sora';
import { store } from '@/store';
import { setSession } from '@/store/slices/authSlice';
import { ToastProvider } from '@/components/ui';
import { SosGlobalBanner } from '@/components/safety';
import { loadToken } from '@/services';
import { loadSession, saveSession } from '@/services/sessionStorage';

export default function RootLayout() {
  const [restored, setRestored] = useState(false);
  const [fontsLoaded, fontError] = useFonts({
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
    Manrope_800ExtraBold,
    Sora_700Bold,
  });

  // Restore the saved login before showing any screen, then keep it saved.
  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    void (async () => {
      const token = await loadToken();
      const session = await loadSession();
      if (token && session) store.dispatch(setSession(session));
      let last = store.getState().auth;
      unsubscribe = store.subscribe(() => {
        const auth = store.getState().auth;
        if (auth !== last) {
          last = auth;
          void saveSession(auth);
        }
      });
      setRestored(true);
    })();
    return () => unsubscribe?.();
  }, []);

  if (!restored || (!fontsLoaded && !fontError)) return null;

  return (
    <Provider store={store}>
      <GestureHandlerRootView style={styles.flex}>
        <SafeAreaProvider>
          <ToastProvider>
            <StatusBar style="auto" />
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
