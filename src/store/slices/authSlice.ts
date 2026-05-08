// src/store/slices/authSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// ✅ Updated role type
type UserRole = 'Admin' | 'Customer' | 'Provider';

interface AuthState {
  token:     string | null;
  userId:    string | null;
  role:      UserRole | null;
  isLoading: boolean;
}

const initialState: AuthState = {
  token:     null,
  userId:    null,
  role:      null,
  isLoading: true,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<{
      token:  string;
      userId: string;
      role:   UserRole;
    }>) => {
      state.token     = action.payload.token;
      state.userId    = action.payload.userId;
      state.role      = action.payload.role;
      state.isLoading = false;
    },

    clearCredentials: (state) => {
      state.token     = null;
      state.userId    = null;
      state.role      = null;
      state.isLoading = false;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setCredentials, clearCredentials, setLoading } = authSlice.actions;
export default authSlice.reducer;