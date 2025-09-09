// src/store/authSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { AuthState, LoginCredentials, SignUpData, User } from '../types/auth';
import * as AuthService from '../services/auth';

export const getCurrentUserAsync = createAsyncThunk<User | null>(
  'auth/getCurrentUser',
  async () => {
    return await AuthService.getCurrentUser();
  }
);

export const loginUser = createAsyncThunk<User, LoginCredentials>(
  'auth/login',
  async (credentials) => {
    return await AuthService.login(credentials);
  }
);

export const signUpUser = createAsyncThunk<User, SignUpData>(
  'auth/signUp',
  async (userData) => {
    return await AuthService.signUp(userData);
  }
);

export const logoutUser = createAsyncThunk<void>(
  'auth/logout',
  async () => {
    await AuthService.logout();
  }
);

// ---- these two were missing in your project (components import them) ----
export const forgotPasswordAsync = createAsyncThunk<void, string>(
  'auth/forgotPassword',
  async (email) => {
    await AuthService.forgotPassword(email);
  }
);

export const updateProfileAsync = createAsyncThunk<User, Partial<User>>(
  'auth/updateProfile',
  async (updates) => {
    return await AuthService.updateProfile(updates);
  }
);
// -------------------------------------------------------------------------

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCurrentUserAsync.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(getCurrentUserAsync.fulfilled, (state, action: PayloadAction<User | null>) => {
        state.loading = false;
        state.user = action.payload;
        state.isAuthenticated = !!action.payload;
      })
      .addCase(getCurrentUserAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? 'Failed to load user';
      })

      .addCase(loginUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.loading = false; state.user = action.payload; state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false; state.error = action.error?.message ?? 'Login failed';
      })

      .addCase(signUpUser.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(signUpUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.loading = false; state.user = action.payload; state.isAuthenticated = true;
      })
      .addCase(signUpUser.rejected, (state, action) => {
        state.loading = false; state.error = action.error?.message ?? 'Sign up failed';
      })

      .addCase(logoutUser.fulfilled, (state) => { state.user = null; state.isAuthenticated = false; })

      .addCase(forgotPasswordAsync.rejected, (state, action) => {
        state.error = action.error?.message ?? 'Failed to reset password';
      })

      .addCase(updateProfileAsync.fulfilled, (state, action: PayloadAction<User>) => {
        state.user = action.payload;
      });
  }
});

export const { clearError } = authSlice.actions;
export default authSlice.reducer;
