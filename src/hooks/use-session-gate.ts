import { useAppSelector } from '@/store/hooks';

/**
 * Where the app should land after the splash, based on who is logged in and how
 * far they got through setup. Mirrors the redirect rules in the plan:
 *   guest                     -> welcome
 *   student, profile incomplete -> upload ID
 *   student, ready            -> matches
 *   owner, setup incomplete   -> owner basics
 *   owner, ready              -> owner home
 */
export function useSessionGate(): string {
  const auth = useAppSelector((state) => state.auth);

  if (auth.status !== 'authenticated') return '/welcome';

  if (auth.role === 'student') {
    return auth.profileComplete ? '/matches' : '/setup/upload-id';
  }

  if (auth.role === 'owner') {
    return auth.setupComplete ? '/owner/home' : '/owner-setup/basics';
  }

  return '/welcome';
}