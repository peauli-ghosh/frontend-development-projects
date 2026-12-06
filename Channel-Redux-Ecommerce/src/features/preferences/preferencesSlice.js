import { createSlice } from '@reduxjs/toolkit';
import { loadPreferences } from '../../app/storage';

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState: loadPreferences(),
  reducers: {
    setCurrency(state, action) { state.currency = action.payload; }
  }
});

export const { setCurrency } = preferencesSlice.actions;
export default preferencesSlice.reducer;
