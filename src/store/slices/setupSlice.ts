import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { StudentProfile } from '@/types';

interface SetupState {
  /** Accumulated wizard input; committed to the profile on the final step. */
  draft: Partial<StudentProfile>;
}

const initialState: SetupState = { draft: {} };

const setupSlice = createSlice({
  name: 'setup',
  initialState,
  reducers: {
    updateDraft(state, action: PayloadAction<Partial<StudentProfile>>) {
      Object.assign(state.draft, action.payload);
    },
    resetDraft() {
      return initialState;
    },
  },
});

export const { updateDraft, resetDraft } = setupSlice.actions;
export default setupSlice.reducer;