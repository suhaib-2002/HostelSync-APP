import type { ConnectRequest, BedRequest } from '@/types';

export const mockConnectRequests: ConnectRequest[] = [
  {
    id: 'cr1',
    fromUserId: 's2',
    toUserId: 's1',
    status: 'pending',
    message: 'Saw we have similar routines — want to connect?',
    createdAt: '2026-11-11T08:00:00.000Z',
  },
];

export const mockBedRequests: BedRequest[] = [
  {
    id: 'br1',
    roomId: 'r1',
    studentId: 's1',
    bedId: 'b1',
    status: 'pending',
    message: 'Interested in a bed at Palm Court.',
    createdAt: '2026-11-10T10:30:00.000Z',
  },
];