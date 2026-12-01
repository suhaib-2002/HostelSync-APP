import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { AppNotification } from '@/types';
import { notificationsApi } from '@/services';
import type { AsyncStatus } from '../status';

interface NotificationsState {
  items: AppNotification[];
  status: AsyncStatus;
}

const initialState: NotificationsState = { items: [], status: 'idle' };

export const fetchNotifications = createAsyncThunk<AppNotification[]>(
  'notifications/fetch',
  async () => notificationsApi.getNotifications(),
);

export const markRead = createAsyncThunk<string, string>('notifications/markRead', async (id) => {
  await notificationsApi.markNotificationRead(id);
  return id;
});

export const markAllRead = createAsyncThunk<void>('notifications/markAllRead', async () => {
  await notificationsApi.markAllNotificationsRead();
});

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchNotifications.rejected, (state) => {
        state.status = 'failed';
      })
      .addCase(markRead.fulfilled, (state, action) => {
        const item = state.items.find((n) => n.id === action.payload);
        if (item) item.read = true;
      })
      .addCase(markAllRead.fulfilled, (state) => {
        state.items.forEach((n) => {
          n.read = true;
        });
      });
  },
});

export default notificationsSlice.reducer;