import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Agreement, Chore, Expense, RematchResult, SwapRequest } from '@/types';
import { livingApi } from '@/services';
import type {
  ChoreInput,
  ExpenseInput,
  LivingHub,
  MonthlySummary,
  SwapInput,
} from '@/services/endpoints/living';
import type { AsyncStatus } from '../status';

interface LivingState {
  hub: LivingHub | null;
  agreement: Agreement | null;
  chores: Chore[];
  expenses: Expense[];
  swaps: SwapRequest[];
  summary: MonthlySummary | null;
  rematch: RematchResult[];
  status: AsyncStatus;
}

const initialState: LivingState = {
  hub: null,
  agreement: null,
  chores: [],
  expenses: [],
  swaps: [],
  summary: null,
  rematch: [],
  status: 'idle',
};

export const fetchLivingHub = createAsyncThunk<LivingHub>('living/fetchHub', async () =>
  livingApi.getLivingHub(),
);

export const signAgreement = createAsyncThunk<Agreement>('living/signAgreement', async () =>
  livingApi.signAgreement(),
);

export const fetchChores = createAsyncThunk<Chore[]>('living/fetchChores', async () =>
  livingApi.getChores(),
);

export const addChore = createAsyncThunk<Chore, ChoreInput>('living/addChore', async (input) =>
  livingApi.addChore(input),
);

export const toggleChore = createAsyncThunk<Chore, { id: string; done: boolean }>(
  'living/toggleChore',
  async ({ id, done }) => livingApi.toggleChore(id, done),
);

export const fetchExpenses = createAsyncThunk<Expense[]>('living/fetchExpenses', async () =>
  livingApi.getExpenses(),
);

export const addExpense = createAsyncThunk<Expense, ExpenseInput>('living/addExpense', async (input) =>
  livingApi.addExpense(input),
);

export const settleUp = createAsyncThunk<{ settled: boolean }, string>(
  'living/settleUp',
  async (expenseId) => livingApi.settleUp(expenseId),
);

export const fetchSummary = createAsyncThunk<MonthlySummary>('living/fetchSummary', async () =>
  livingApi.getMonthlySummary(),
);

export const fetchSwaps = createAsyncThunk<SwapRequest[]>('living/fetchSwaps', async () =>
  livingApi.getSwapRequests(),
);

export const createSwap = createAsyncThunk<SwapRequest, SwapInput>('living/createSwap', async (input) =>
  livingApi.createSwap(input),
);

export const fetchRematch = createAsyncThunk<RematchResult[]>('living/fetchRematch', async () =>
  livingApi.getRematchResults(),
);

const livingSlice = createSlice({
  name: 'living',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLivingHub.fulfilled, (state, action) => {
        state.hub = action.payload;
        state.agreement = action.payload.agreement;
        state.chores = action.payload.chores;
        state.status = 'succeeded';
      })
      .addCase(signAgreement.fulfilled, (state, action) => {
        state.agreement = action.payload;
      })
      .addCase(fetchChores.fulfilled, (state, action) => {
        state.chores = action.payload;
      })
      .addCase(addChore.fulfilled, (state, action) => {
        state.chores.unshift(action.payload);
      })
      .addCase(toggleChore.fulfilled, (state, action) => {
        const idx = state.chores.findIndex((c) => c.id === action.payload.id);
        if (idx >= 0) state.chores[idx] = action.payload;
      })
      .addCase(fetchExpenses.fulfilled, (state, action) => {
        state.expenses = action.payload;
      })
      .addCase(addExpense.fulfilled, (state, action) => {
        state.expenses.unshift(action.payload);
      })
      .addCase(fetchSummary.fulfilled, (state, action) => {
        state.summary = action.payload;
      })
      .addCase(fetchSwaps.fulfilled, (state, action) => {
        state.swaps = action.payload;
      })
      .addCase(createSwap.fulfilled, (state, action) => {
        state.swaps.unshift(action.payload);
      })
      .addCase(fetchRematch.fulfilled, (state, action) => {
        state.rematch = action.payload;
      });
  },
});

export default livingSlice.reducer;