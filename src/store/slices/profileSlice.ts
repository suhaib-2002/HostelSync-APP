import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { StudentProfile } from '@/types';
import { profileApi } from '@/services';
import type { AsyncStatus } from '../status';

interface ProfileState {
  me: StudentProfile | null;
  status: AsyncStatus;
  error: string | null;
}

const initialState: ProfileState = { me: null, status: 'idle', error: null };

export const fetchMyProfile = createAsyncThunk<StudentProfile>(
  'profile/fetchMy',
  async () => profileApi.getMyStudentProfile(),
);

export const updateMyProfile = createAsyncThunk<StudentProfile, Partial<StudentProfile>>(
  'profile/update',
  async (patch) => profileApi.updateStudentProfile('s1', patch),
);

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    clearProfile(state) {
      state.me = null;
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyProfile.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchMyProfile.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.me = action.payload;
      })
      .addCase(fetchMyProfile.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Failed to load profile';
      })
      .addCase(updateMyProfile.fulfilled, (state, action) => {
        state.me = action.payload;
      });
  },
});

export const { clearProfile } = profileSlice.actions;
export default profileSlice.reducer;