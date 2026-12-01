import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { Room, RoomFilters } from '@/types';
import { roomsApi } from '@/services';
import type { AsyncStatus } from '../status';

interface RoomsState {
  items: Room[];
  savedIds: string[];
  status: AsyncStatus;
  error: string | null;
}

const initialState: RoomsState = { items: [], savedIds: [], status: 'idle', error: null };

export const fetchRooms = createAsyncThunk<Room[], Partial<RoomFilters> | undefined>(
  'rooms/fetch',
  async (filters) => roomsApi.getRooms(filters),
);

const roomsSlice = createSlice({
  name: 'rooms',
  initialState,
  reducers: {
    setSavedRooms(state, action: PayloadAction<string[]>) {
      state.savedIds = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchRooms.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchRooms.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchRooms.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Failed to load rooms';
      });
  },
});

export const { setSavedRooms } = roomsSlice.actions;
export default roomsSlice.reducer;