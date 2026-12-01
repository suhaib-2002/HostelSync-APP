import { USE_MOCK } from '../config';
import { apiClient } from '../apiClient';
import { delay } from '../utils';
import { getViewerGender } from '../viewer';
import { mockRooms } from '@/mock';
import type { Room, RoomFilters, BedRequest } from '@/types';

export async function getRooms(filters?: Partial<RoomFilters>): Promise<Room[]> {
  if (USE_MOCK) {
    await delay();
    const other = getViewerGender() === 'female' ? 'boys' : 'girls';
    let list = mockRooms.filter((r) => r.hostelType !== other);
    if (filters?.city) list = list.filter((r) => r.city === filters.city);
    if (filters?.area) list = list.filter((r) => r.area === filters.area);
    if (typeof filters?.rentMax === 'number') {
      const max = filters.rentMax;
      list = list.filter((r) => r.rentPerBed <= max);
    }
    return list;
  }
  const { data } = await apiClient.get<Room[]>('/rooms', { params: filters });
  return data;
}

export async function getRoomById(id: string): Promise<Room | undefined> {
  if (USE_MOCK) {
    await delay();
    return mockRooms.find((r) => r.id === id);
  }
  const { data } = await apiClient.get<Room>(`/rooms/${id}`);
  return data;
}

export async function getSavedRoomIds(): Promise<string[]> {
  if (USE_MOCK) {
    await delay();
    return ['r1'];
  }
  const { data } = await apiClient.get<string[]>('/rooms/saved');
  return data;
}

export async function toggleSavedRoom(id: string, saved: boolean): Promise<string[]> {
  if (USE_MOCK) {
    await delay();
    const base = await getSavedRoomIds();
    return saved ? Array.from(new Set([...base, id])) : base.filter((x) => x !== id);
  }
  const { data } = await apiClient.post<string[]>('/rooms/saved', { roomId: id, saved });
  return data;
}

export async function requestBed(
  roomId: string,
  bedId?: string,
  message?: string,
): Promise<BedRequest> {
  if (USE_MOCK) {
    await delay();
    return {
      id: `br-${Date.now()}`,
      roomId,
      studentId: 's1',
      bedId,
      status: 'pending',
      message,
      createdAt: new Date().toISOString(),
    };
  }
  const { data } = await apiClient.post<BedRequest>('/rooms/requests', { roomId, bedId, message });
  return data;
}