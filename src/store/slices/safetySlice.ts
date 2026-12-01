import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { SOSIncident, TrustedContact, Coordinates } from '@/types';
import { safetyApi } from '@/services';
import type { AsyncStatus } from '../status';

interface SafetyState {
  contacts: TrustedContact[];
  sos: SOSIncident | null;
  status: AsyncStatus;
}

const initialState: SafetyState = { contacts: [], sos: null, status: 'idle' };

export const fetchContacts = createAsyncThunk<TrustedContact[]>(
  'safety/fetchContacts',
  async () => safetyApi.getTrustedContacts(),
);

export const addContact = createAsyncThunk<
  TrustedContact,
  { name: string; phone: string; relationship?: string }
>('safety/addContact', async (p) => safetyApi.addTrustedContact(p.name, p.phone, p.relationship));

export const removeContact = createAsyncThunk<string, string>('safety/removeContact', async (id) => {
  await safetyApi.removeTrustedContact(id);
  return id;
});

export const triggerSos = createAsyncThunk<SOSIncident, Coordinates | undefined>(
  'safety/triggerSos',
  async (coords) => safetyApi.triggerSOS(coords),
);

export const resolveSos = createAsyncThunk<string, string>('safety/resolveSos', async (id) => {
  await safetyApi.resolveSOS(id);
  return id;
});

const safetySlice = createSlice({
  name: 'safety',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.contacts = action.payload;
        state.status = 'succeeded';
      })
      .addCase(addContact.fulfilled, (state, action) => {
        state.contacts.push(action.payload);
      })
      .addCase(removeContact.fulfilled, (state, action) => {
        state.contacts = state.contacts.filter((c) => c.id !== action.payload);
      })
      .addCase(triggerSos.fulfilled, (state, action) => {
        state.sos = action.payload;
      })
      .addCase(resolveSos.fulfilled, (state) => {
        state.sos = null;
      });
  },
});

export default safetySlice.reducer;