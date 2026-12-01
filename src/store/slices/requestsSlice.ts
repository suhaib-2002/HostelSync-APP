import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { BedRequest, ConnectRequest } from '@/types';
import { matchesApi, ownerApi, roomsApi } from '@/services';
import type { AsyncStatus } from '../status';

interface RequestsState {
  connect: ConnectRequest[];
  bed: BedRequest[];
  status: AsyncStatus;
}

const initialState: RequestsState = { connect: [], bed: [], status: 'idle' };

export const fetchConnectRequests = createAsyncThunk<ConnectRequest[]>(
  'requests/fetchConnect',
  async () => matchesApi.getConnectRequests(),
);

export const fetchBedRequests = createAsyncThunk<BedRequest[]>(
  'requests/fetchBed',
  async () => ownerApi.getOwnerRequests(),
);

export const respondConnect = createAsyncThunk<
  ConnectRequest,
  { id: string; accept: boolean }
>('requests/respondConnect', async ({ id, accept }) => matchesApi.respondConnectRequest(id, accept));

export const sendBedRequest = createAsyncThunk<
  BedRequest,
  { roomId: string; bedId?: string; message?: string }
>('requests/sendBed', async (payload) => roomsApi.requestBed(payload.roomId, payload.bedId, payload.message));

const requestsSlice = createSlice({
  name: 'requests',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchConnectRequests.fulfilled, (state, action) => {
        state.connect = action.payload;
        state.status = 'succeeded';
      })
      .addCase(fetchBedRequests.fulfilled, (state, action) => {
        state.bed = action.payload;
        state.status = 'succeeded';
      })
      .addCase(respondConnect.fulfilled, (state, action) => {
        const idx = state.connect.findIndex((r) => r.id === action.payload.id);
        if (idx >= 0) state.connect[idx] = action.payload;
      })
      .addCase(sendBedRequest.fulfilled, (state, action) => {
        state.bed.unshift(action.payload);
      });
  },
});

export default requestsSlice.reducer;