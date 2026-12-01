import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { MatchFilters, RoomFilters } from '@/types';

interface FiltersState {
  match: MatchFilters;
  room: RoomFilters;
}

const defaultMatch: MatchFilters = {
  minScore: 60,
  verifiedOnly: false,
};

const defaultRoom: RoomFilters = {
  hostelTypes: [],
  roomTypes: [],
  facilities: [],
  verifiedOnly: false,
};

const initialState: FiltersState = {
  match: defaultMatch,
  room: defaultRoom,
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setMatchFilters(state, action: PayloadAction<Partial<MatchFilters>>) {
      Object.assign(state.match, action.payload);
    },
    resetMatchFilters(state) {
      state.match = { ...defaultMatch };
    },
    setRoomFilters(state, action: PayloadAction<Partial<RoomFilters>>) {
      Object.assign(state.room, action.payload);
    },
    resetRoomFilters(state) {
      state.room = { ...defaultRoom, hostelTypes: [], roomTypes: [], facilities: [] };
    },
  },
});

export const {
  setMatchFilters,
  resetMatchFilters,
  setRoomFilters,
  resetRoomFilters,
} = filtersSlice.actions;
export default filtersSlice.reducer;