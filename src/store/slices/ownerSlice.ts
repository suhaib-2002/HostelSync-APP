import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { BedRequest, Room } from '@/types';
import { ownerApi } from '@/services';
import type { ListingInput, OwnerDashboard } from '@/services/endpoints/owner';
import type { AsyncStatus } from '../status';

interface OwnerState {
  dashboard: OwnerDashboard | null;
  listings: Room[];
  requests: BedRequest[];
  status: AsyncStatus;
}

const initialState: OwnerState = {
  dashboard: null,
  listings: [],
  requests: [],
  status: 'idle',
};

export const fetchOwnerDashboard = createAsyncThunk<OwnerDashboard>(
  'owner/fetchDashboard',
  async () => ownerApi.getOwnerDashboard(),
);

export const fetchOwnerListings = createAsyncThunk<Room[]>('owner/fetchListings', async () =>
  ownerApi.getOwnerListings(),
);

export const saveOwnerListing = createAsyncThunk<Room, ListingInput>(
  'owner/saveListing',
  async (input) => ownerApi.saveListing(input),
);

export const fetchOwnerRequests = createAsyncThunk<BedRequest[]>(
  'owner/fetchRequests',
  async () => ownerApi.getOwnerRequests(),
);

const ownerSlice = createSlice({
  name: 'owner',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOwnerDashboard.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchOwnerDashboard.fulfilled, (state, action) => {
        state.dashboard = action.payload;
        state.status = 'succeeded';
      })
      .addCase(fetchOwnerDashboard.rejected, (state) => {
        state.status = 'failed';
      })
      .addCase(fetchOwnerListings.fulfilled, (state, action) => {
        state.listings = action.payload;
      })
      .addCase(saveOwnerListing.fulfilled, (state, action) => {
        const idx = state.listings.findIndex((r) => r.id === action.payload.id);
        if (idx >= 0) state.listings[idx] = action.payload;
        else state.listings.unshift(action.payload);
      })
      .addCase(fetchOwnerRequests.fulfilled, (state, action) => {
        state.requests = action.payload;
      });
  },
});

export default ownerSlice.reducer;