import { USE_MOCK } from '../config';
import { apiClient } from '../apiClient';
import { delay } from '../utils';
import { saveToken, clearToken } from '../tokenStorage';
import type { Role, VerificationStatus } from '@/types';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  fullName: string;
  email: string;
  password: string;
  role: Role;
  phone?: string;
}

export interface SessionInfo {
  role: Role;
  profileComplete: boolean;
  setupComplete: boolean;
  userName: string;
  verification: VerificationStatus;
}

export interface AuthResult extends SessionInfo {
  token: string;
}

const MOCK_TOKEN = 'mock-token';

const mockSession: AuthResult = {
  token: MOCK_TOKEN,
  role: 'student',
  profileComplete: true,
  setupComplete: true,
  userName: 'Ayesha Khan',
  verification: 'approved',
};

export async function login(payload: LoginPayload): Promise<AuthResult> {
  if (USE_MOCK) {
    await delay();
    await saveToken(MOCK_TOKEN);
    return mockSession;
  }
  const { data } = await apiClient.post<AuthResult>('/auth/login', payload);
  await saveToken(data.token);
  return data;
}

export async function signup(payload: SignupPayload): Promise<AuthResult> {
  if (USE_MOCK) {
    await delay();
    await saveToken(MOCK_TOKEN);
    return {
      ...mockSession,
      role: payload.role,
      profileComplete: false,
      setupComplete: false,
      userName: payload.fullName,
      verification: 'not_submitted',
    };
  }
  const { data } = await apiClient.post<AuthResult>('/auth/signup', payload);
  await saveToken(data.token);
  return data;
}

export async function verifyOtp(code: string): Promise<{ verified: boolean }> {
  if (USE_MOCK) {
    await delay();
    return { verified: code.length >= 4 };
  }
  const { data } = await apiClient.post<{ verified: boolean }>('/auth/verify-otp', { code });
  return data;
}

export async function resendOtp(): Promise<{ sent: boolean }> {
  if (USE_MOCK) {
    await delay();
    return { sent: true };
  }
  const { data } = await apiClient.post<{ sent: boolean }>('/auth/resend-otp');
  return data;
}

export async function forgotPassword(email: string): Promise<{ sent: boolean }> {
  if (USE_MOCK) {
    await delay();
    return { sent: true };
  }
  const { data } = await apiClient.post<{ sent: boolean }>('/auth/forgot-password', { email });
  return data;
}

export async function logout(): Promise<void> {
  if (!USE_MOCK) {
    try {
      await apiClient.post('/auth/logout');
    } catch {
      // Ignore network errors on logout; clear the local token regardless.
    }
  }
  await clearToken();
}

export async function getSession(): Promise<SessionInfo> {
  if (USE_MOCK) {
    await delay();
    return mockSession;
  }
  const { data } = await apiClient.get<SessionInfo>('/auth/me');
  return data;
}