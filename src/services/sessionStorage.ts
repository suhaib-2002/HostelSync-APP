import * as SecureStore from 'expo-secure-store';
import type { AuthState } from '@/store/slices/authSlice';

const KEY = 'hostelsync.auth.session';

/** Reads the saved session. Returns null when there is none or it is unreadable. */
export async function loadSession(): Promise<AuthState | null> {
  try {
    const raw = await SecureStore.getItemAsync(KEY);
    return raw ? (JSON.parse(raw) as AuthState) : null;
  } catch {
    return null;
  }
}

export async function saveSession(session: AuthState): Promise<void> {
  try {
    await SecureStore.setItemAsync(KEY, JSON.stringify(session));
  } catch {
    // Storage is unavailable (for example on web). The session lasts until restart.
  }
}
