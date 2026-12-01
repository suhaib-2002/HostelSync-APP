import { create, AxiosError } from 'axios';
import { API_URL, REQUEST_TIMEOUT_MS } from './config';
import { getCachedToken, clearToken } from './tokenStorage';

/**
 * Shared Axios instance. A request interceptor attaches the bearer token and a
 * response interceptor normalises errors and clears the token on 401.
 */
export const apiClient = create({
  baseURL: API_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.request.use((config) => {
  const token = getCachedToken();
  if (token) config.headers.set('Authorization', `Bearer ${token}`);
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string }>) => {
    if (error.response?.status === 401) {
      void clearToken();
    }
    const message =
      error.response?.data?.message ?? error.message ?? 'Something went wrong. Please try again.';
    return Promise.reject(new Error(message));
  },
);

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return 'Something went wrong. Please try again.';
}