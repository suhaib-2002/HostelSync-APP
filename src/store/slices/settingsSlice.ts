import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type Language = 'en' | 'ur';

interface SettingsState {
  language: Language;
  pushEnabled: boolean;
  emailUpdates: boolean;
}

const initialState: SettingsState = {
  language: 'en',
  pushEnabled: true,
  emailUpdates: false,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setLanguage(state, action: PayloadAction<Language>) {
      state.language = action.payload;
    },
    setPushEnabled(state, action: PayloadAction<boolean>) {
      state.pushEnabled = action.payload;
    },
    setEmailUpdates(state, action: PayloadAction<boolean>) {
      state.emailUpdates = action.payload;
    },
  },
});

export const { setLanguage, setPushEnabled, setEmailUpdates } = settingsSlice.actions;
export default settingsSlice.reducer;