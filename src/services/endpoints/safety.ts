import { USE_MOCK } from '../config';
import { apiClient } from '../apiClient';
import { delay } from '../utils';
import { mockTrustedContacts } from '@/mock';
import type { TrustedContact, SOSIncident, Coordinates } from '@/types';

export async function getTrustedContacts(): Promise<TrustedContact[]> {
  if (USE_MOCK) {
    await delay();
    return mockTrustedContacts;
  }
  const { data } = await apiClient.get<TrustedContact[]>('/safety/contacts');
  return data;
}

export async function addTrustedContact(
  name: string,
  phone: string,
  relationship?: string,
): Promise<TrustedContact> {
  if (USE_MOCK) {
    await delay();
    return { id: `tc-${Date.now()}`, name, phone, relationship };
  }
  const { data } = await apiClient.post<TrustedContact>('/safety/contacts', {
    name,
    phone,
    relationship,
  });
  return data;
}

export async function removeTrustedContact(id: string): Promise<void> {
  if (USE_MOCK) {
    await delay();
    return;
  }
  await apiClient.delete(`/safety/contacts/${id}`);
}

export async function triggerSOS(coords?: Coordinates): Promise<SOSIncident> {
  if (USE_MOCK) {
    await delay();
    return {
      id: `sos-${Date.now()}`,
      status: 'active',
      startedAt: new Date().toISOString(),
      latitude: coords?.latitude,
      longitude: coords?.longitude,
      notifiedContactIds: mockTrustedContacts.map((c) => c.id),
    };
  }
  const { data } = await apiClient.post<SOSIncident>('/safety/sos', { ...coords });
  return data;
}

export async function resolveSOS(id: string): Promise<void> {
  if (USE_MOCK) {
    await delay();
    return;
  }
  await apiClient.post(`/safety/sos/${id}/resolve`);
}

export async function reportUser(targetId: string, reason: string): Promise<{ reported: boolean }> {
  if (USE_MOCK) {
    await delay();
    return { reported: true };
  }
  const { data } = await apiClient.post<{ reported: boolean }>('/safety/report', {
    targetId,
    reason,
  });
  return data;
}