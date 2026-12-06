import { createSlice } from '@reduxjs/toolkit';
import { loadSession } from '../../app/storage';

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: loadSession(), status: 'idle', error: null },
  reducers: {
    login(state, action) {
      const { name, email } = action.payload;
      state.user = { name, email };
      state.status = 'authenticated';
      state.error = null;
    },
    logout(state) {
      state.user = null;
      state.status = 'idle';
      state.error = null;
    }
  }
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
export const selectCurrentUser = state => state.auth.user;
export const selectIsAuthenticated = state => Boolean(state.auth.user);
