import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { Match, MatchFilters } from '@/types';
import { matchesApi } from '@/services';
import type { AsyncStatus } from '../status';

interface MatchesState {
  items: Match[];
  selectedId: string | null;
  status: AsyncStatus;
  error: string | null;
}

const initialState: MatchesState = { items: [], selectedId: null, status: 'idle', error: null };

export const fetchMatches = createAsyncThunk<Match[], Partial<MatchFilters> | undefined>(
  'matches/fetch',
  async (filters, { getState }) => {
    // Only students approved by an administrator may see matches.
    const { auth } = getState() as { auth: { verification: string } };
    return auth.verification === 'approved' ? matchesApi.getMatches(filters) : [];
  },
);

const matchesSlice = createSlice({
  name: 'matches',
  initialState,
  reducers: {
    setSelectedMatch(state, action: PayloadAction<string | null>) {
      state.selectedId = action.payload;
    },
    clearMatches() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMatches.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchMatches.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchMatches.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Failed to load matches';
      });
  },
});

export const { setSelectedMatch, clearMatches } = matchesSlice.actions;
export default matchesSlice.reducer;