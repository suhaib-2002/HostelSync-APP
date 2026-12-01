import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import profileReducer from './slices/profileSlice';
import setupReducer from './slices/setupSlice';
import testReducer from './slices/testSlice';
import matchesReducer from './slices/matchesSlice';
import filtersReducer from './slices/filtersSlice';
import roomsReducer from './slices/roomsSlice';
import requestsReducer from './slices/requestsSlice';
import chatReducer from './slices/chatSlice';
import pollsReducer from './slices/pollsSlice';
import safetyReducer from './slices/safetySlice';
import notificationsReducer from './slices/notificationsSlice';
import settingsReducer from './slices/settingsSlice';
import ownerVerificationReducer from './slices/ownerVerificationSlice';
import ownerReducer from './slices/ownerSlice';
import livingReducer from './slices/livingSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    profile: profileReducer,
    setup: setupReducer,
    test: testReducer,
    matches: matchesReducer,
    filters: filtersReducer,
    rooms: roomsReducer,
    requests: requestsReducer,
    chat: chatReducer,
    polls: pollsReducer,
    safety: safetyReducer,
    notifications: notificationsReducer,
    settings: settingsReducer,
    ownerVerification: ownerVerificationReducer,
    owner: ownerReducer,
    living: livingReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;