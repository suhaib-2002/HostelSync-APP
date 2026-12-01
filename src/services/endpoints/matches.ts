import { USE_MOCK } from '../config';
import { apiClient } from '../apiClient';
import { delay } from '../utils';
import { mockMatches } from '@/mock';
import type { Match, MatchFilters, ConnectRequest } from '@/types';

export async function getMatches(filters?: Partial<MatchFilters>): Promise<Match[]> {
  if (USE_MOCK) {
    await delay();
    const min = filters?.minScore;
    return typeof min === 'number' ? mockMatches.filter((m) => m.score >= min) : mockMatches;
  }
  const { data } = await apiClient.get<Match[]>('/matches', { params: filters });
  return data;
}

export async function getMatchById(id: string): Promise<Match | undefined> {
  if (USE_MOCK) {
    await delay();
    return mockMatches.find((m) => m.id === id);
  }
  const { data } = await apiClient.get<Match>(`/matches/${id}`);
  return data;
}

export async function sendConnectRequest(
  toUserId: string,
  message?: string,
): Promise<ConnectRequest> {
  if (USE_MOCK) {
    await delay();
    return {
      id: `cr-${Date.now()}`,
      fromUserId: 's1',
      toUserId,
      status: 'pending',
      message,
      createdAt: new Date().toISOString(),
    };
  }
  const { data } = await apiClient.post<ConnectRequest>('/matches/connect', { toUserId, message });
  return data;
}

export async function getConnectRequests(): Promise<ConnectRequest[]> {
  if (USE_MOCK) {
    await delay();
    return [];
  }
  const { data } = await apiClient.get<ConnectRequest[]>('/matches/requests');
  return data;
}

export async function respondConnectRequest(id: string, accept: boolean): Promise<ConnectRequest> {
  if (USE_MOCK) {
    await delay();
    return {
      id,
      fromUserId: 's2',
      toUserId: 's1',
      status: accept ? 'accepted' : 'declined',
      createdAt: new Date().toISOString(),
    };
  }
  const { data } = await apiClient.post<ConnectRequest>(`/matches/requests/${id}/respond`, {
    accept,
  });
  return data;
}