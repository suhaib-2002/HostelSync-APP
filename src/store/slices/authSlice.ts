import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type Role = 'student' | 'owner';
export type SessionStatus = 'guest' | 'authenticated';

export interface AuthState {
  status: SessionStatus;
  role: Role | null;
  /** Student finished the profile wizard. */
  profileComplete: boolean;
  /** Owner finished owner setup + verification basics. */
  setupComplete: boolean;
  userName: string;
}

const initialState: AuthState = {
  status: 'guest',
  role: null,
  profileComplete: false,
  setupComplete: false,
  userName: '',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession(state, action: PayloadAction<Partial<AuthState>>) {
      Object.assign(state, action.payload);
    },
    setRole(state, action: PayloadAction<Role>) {
      state.role = action.payload;
    },
    logout(state) {
      Object.assign(state, initialState);
    },
  },
});

export const { setSession, setRole, logout } = authSlice.actions;
export default authSlice.reducer;