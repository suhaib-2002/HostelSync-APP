import type { Role } from '@/types';

export interface AuthLike {
  role: Role | null;
  profileComplete: boolean;
  setupComplete: boolean;
}

/** Where to send a user right after a successful login/signup. */
export function routeAfterAuth(info: AuthLike): string {
  if (info.role === 'student') return info.profileComplete ? '/matches' : '/setup/upload-id';
  if (info.role === 'owner') return info.setupComplete ? '/owner/home' : '/owner-setup/basics';
  return '/welcome';
}