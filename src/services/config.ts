import Constants from 'expo-constants';

/**
 * Runtime configuration. Values come from Expo public env vars (see
 * .env.example) so no API URL or secret is hardcoded in source. EXPO_PUBLIC_*
 * vars are inlined by Expo; we read them defensively to stay type-safe.
 */
const env =
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};

const extra = (Constants.expoConfig?.extra ?? {}) as { apiUrl?: string };

export const API_URL: string =
  env.EXPO_PUBLIC_API_URL ?? extra.apiUrl ?? 'http://localhost:8000';

/** When true, the endpoint modules return mock data instead of hitting HTTP. */
export const USE_MOCK: boolean = (env.EXPO_PUBLIC_USE_MOCK ?? 'true').toLowerCase() !== 'false';

export const REQUEST_TIMEOUT_MS = 15000;

export const ENV_NAME: string = env.EXPO_PUBLIC_ENV ?? 'development';