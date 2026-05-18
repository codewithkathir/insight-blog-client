import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { SettingsMap } from '@/types/api';

interface SettingsState {
  data: SettingsMap;
  isLoading: boolean;
}

const initialState: SettingsState = {
  data: {},
  isLoading: false,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setSettings: (state, action: PayloadAction<SettingsMap>) => {
      state.data = action.payload;
      state.isLoading = false;
    },
    setSettingsLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setSettings, setSettingsLoading } = settingsSlice.actions;
export default settingsSlice.reducer;
