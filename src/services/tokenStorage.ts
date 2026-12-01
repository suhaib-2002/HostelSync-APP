import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'hostelsync.auth.token';

/** In-memory cache so the Axios request interceptor can read the token sync. */
let cachedToken: string | null = null;

/** Load the token from secure storage into the cache (call once at startup). */
export async function loadToken(): Promise<string | null> {
  try {
    cachedToken = await SecureStore.getItemAsync(TOKEN_KEY);
  } catch {
    cachedToken = null;
  }
  return cachedToken;
}

export function getCachedToken(): string | null {
  return cachedToken;
}

export async function saveToken(token: string): Promise<void> {
  cachedToken = token;
  try {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
  } catch {
    // Ignore storage failures; the in-memory token still works this session.
  }
}

export async function clearToken(): Promise<void> {
  cachedToken = null;
  try {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  } catch {
    // Ignore.
  }
}