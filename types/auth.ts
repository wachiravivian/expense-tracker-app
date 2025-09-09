// src/types/auth.ts
export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string; // ISO string
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignUpData {
  name: string;
  email: string;
  password: string;
  // confirmPassword should be handled only in the UI (not sent to backend),
  // so we don't include it here.
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}
