import { useAppSelector } from '@/store/hooks';

/** True once a connection request between you and this person was accepted. */
export function useConnectedIds(): Set<string> {
  const requests = useAppSelector((s) => s.requests.connect);
  const ids = new Set<string>();
  for (const r of requests) {
    if (r.status === 'accepted') {
      ids.add(r.toUserId);
      ids.add(r.fromUserId);
    }
  }
  return ids;
}
