import { USE_MOCK } from '../config';
import { apiClient } from '../apiClient';
import { delay } from '../utils';
import { mockNotifications } from '@/mock';
import type { AppNotification } from '@/types';

export async function getNotifications(): Promise<AppNotification[]> {
  if (USE_MOCK) {
    await delay();
    return mockNotifications;
  }
  const { data } = await apiClient.get<AppNotification[]>('/notifications');
  return data;
}

export async function markNotificationRead(id: string): Promise<void> {
  if (USE_MOCK) {
    await delay();
    return;
  }
  await apiClient.post(`/notifications/${id}/read`);
}

export async function markAllNotificationsRead(): Promise<void> {
  if (USE_MOCK) {
    await delay();
    return;
  }
  await apiClient.post('/notifications/read-all');
}