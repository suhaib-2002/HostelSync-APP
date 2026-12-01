import { USE_MOCK } from '../config';
import { apiClient } from '../apiClient';
import { delay } from '../utils';
import { mockRooms, mockBedRequests } from '@/mock';
import type { Room, Bed, BedRequest } from '@/types';

export interface OwnerDashboard {
  listings: number;
  freeBeds: number;
  newRequests: number;
}

export interface ListingInput {
  title: string;
  hostelType: Room['hostelType'];
  roomType: Room['roomType'];
  city: string;
  area: string;
  rentPerBed: number;
  totalBeds: number;
  facilities: Room['facilities'];
  curfew?: string;
  guestPolicy: Room['guestPolicy'];
  description?: string;
}

export async function getOwnerDashboard(): Promise<OwnerDashboard> {
  if (USE_MOCK) {
    await delay();
    return {
      listings: mockRooms.length,
      freeBeds: mockRooms.reduce((n, r) => n + r.availableBeds, 0),
      newRequests: mockBedRequests.length,
    };
  }
  const { data } = await apiClient.get<OwnerDashboard>('/owner/dashboard');
  return data;
}

export async function getOwnerListings(): Promise<Room[]> {
  if (USE_MOCK) {
    await delay();
    return mockRooms;
  }
  const { data } = await apiClient.get<Room[]>('/owner/listings');
  return data;
}

export async function getOwnerListing(id: string): Promise<Room | undefined> {
  if (USE_MOCK) {
    await delay();
    return mockRooms.find((r) => r.id === id);
  }
  const { data } = await apiClient.get<Room>(`/owner/listings/${id}`);
  return data;
}

export async function saveListing(input: ListingInput): Promise<Room> {
  if (USE_MOCK) {
    await delay();
    return {
      id: `r-${Date.now()}`,
      ownerId: 'o1',
      title: input.title,
      hostelType: input.hostelType,
      roomType: input.roomType,
      city: input.city,
      area: input.area,
      rentPerBed: input.rentPerBed,
      totalBeds: input.totalBeds,
      availableBeds: input.totalBeds,
      facilities: input.facilities,
      curfew: input.curfew,
      guestPolicy: input.guestPolicy,
      images: [],
      verified: false,
      description: input.description,
    };
  }
  const { data } = await apiClient.post<Room>('/owner/listings', input);
  return data;
}

export async function getListingBeds(roomId: string): Promise<Bed[]> {
  if (USE_MOCK) {
    await delay();
    const room = mockRooms.find((r) => r.id === roomId);
    if (!room) return [];
    return Array.from({ length: room.totalBeds }).map((_, i) => ({
      id: `${roomId}-b${i + 1}`,
      label: `Bed ${i + 1}`,
      status: i < room.availableBeds ? 'available' : 'occupied',
    }));
  }
  const { data } = await apiClient.get<Bed[]>(`/owner/listings/${roomId}/beds`);
  return data;
}

export async function updateBed(roomId: string, bedId: string, patch: Partial<Bed>): Promise<Bed> {
  if (USE_MOCK) {
    await delay();
    return {
      id: bedId,
      label: patch.label ?? 'Bed',
      status: patch.status ?? 'available',
      price: patch.price,
      occupantName: patch.occupantName,
    };
  }
  const { data } = await apiClient.patch<Bed>(`/owner/listings/${roomId}/beds/${bedId}`, patch);
  return data;
}

export async function getOwnerRequests(): Promise<BedRequest[]> {
  if (USE_MOCK) {
    await delay();
    return mockBedRequests;
  }
  const { data } = await apiClient.get<BedRequest[]>('/owner/requests');
  return data;
}