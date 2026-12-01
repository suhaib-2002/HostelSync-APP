import { createSlice, createAsyncThunk, type PayloadAction } from '@reduxjs/toolkit';
import type { Poll } from '@/types';
import { chatApi } from '@/services';

interface PollsState {
  byId: Record<string, Poll>;
}

const initialState: PollsState = { byId: {} };

export const votePoll = createAsyncThunk<Poll, { pollId: string; optionId: string }>(
  'polls/vote',
  async ({ pollId, optionId }) => chatApi.votePoll(pollId, optionId),
);

export const createPoll = createAsyncThunk<
  Poll,
  { conversationId: string; question: string; options: string[] }
>('polls/create', async (payload) =>
  chatApi.createPoll(payload.conversationId, payload.question, payload.options),
);

const pollsSlice = createSlice({
  name: 'polls',
  initialState,
  reducers: {
    upsertPoll(state, action: PayloadAction<Poll>) {
      state.byId[action.payload.id] = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(votePoll.fulfilled, (state, action) => {
        state.byId[action.payload.id] = action.payload;
      })
      .addCase(createPoll.fulfilled, (state, action) => {
        state.byId[action.payload.id] = action.payload;
      });
  },
});

export const { upsertPoll } = pollsSlice.actions;
export default pollsSlice.reducer;