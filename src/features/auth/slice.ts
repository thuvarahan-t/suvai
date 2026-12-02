import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthUser } from './schema';

type AuthState = { user: AuthUser | null };

const initialState: AuthState = { user: null };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
    },
    clearSession(state) {
      state.user = null;
    },
  },
});

export type { AuthUser } from './schema';
export const { setSession, clearSession } = authSlice.actions;
export const authReducer = authSlice.reducer;
