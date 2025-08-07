import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface FieldErrors {
  email?: string[];
  password?: string[];
  [key: string]: string[] | undefined; // Allow other field errors
}

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  fieldErrors: FieldErrors;
  isAuthLoaded: boolean;
}

interface LoginFailurePayload {
  error: string;
  fieldErrors?: FieldErrors;
}

const initialDefaultState: AuthState = {
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  fieldErrors: {},
  isAuthLoaded: false,
};

// Only used inside client-side hook (not here!)

export const loadState = (): AuthState => {
  try {
    const serializedState = localStorage.getItem("authState");
    if (serializedState === null) return initialDefaultState;

    const parsed = JSON.parse(serializedState);

    return {
      ...initialDefaultState,
      ...parsed,
      isAuthLoaded: true,
    };
  } catch {

    return {
      ...initialDefaultState,
      error: "Failed to load auth state from localStorage.",
      isAuthLoaded: true,
    };
  }
};

const initialState: AuthState = initialDefaultState;

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart: (state) => {
      state.isLoading = true;
      state.error = null;
      state.fieldErrors = {};
    },
    loginSuccess: (
      state,
      action: PayloadAction<{ access: string; refresh: string }>
    ) => {
      state.accessToken = action.payload.access;
      state.refreshToken = action.payload.refresh;
      state.isAuthenticated = true;
      state.isLoading = false;
      state.error = null;
    },
    loginFailure: (
      state,
      action: PayloadAction<LoginFailurePayload>
    ) => {
      state.isLoading = false;
      state.error = action.payload.error;
      state.fieldErrors = action.payload.fieldErrors || {};
    },
    logout: (state) => {
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      localStorage.removeItem("authState");
    },

    // In your authSlice.ts
    setCredentials: (
      state,
      action: PayloadAction<{
        accessToken: string;
        refreshToken: string;
      }>
    ) => {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.isAuthenticated = true;
      localStorage.setItem("authState", JSON.stringify(state));
    },
    finishedInitialLoad: (state) => {
      state.isLoading = false;
    },

    tokenRefreshSuccess: (
      state,
      action: PayloadAction<{ accessToken: string }>
    ) => {
      state.accessToken = action.payload.accessToken;
      state.isAuthenticated = true;
      // Persist the new state
      localStorage.setItem("authState", JSON.stringify(state));
    },
    tokenRefreshFailure: (state) => {
      state.accessToken = null;
      state.refreshToken = null;
      state.isAuthenticated = false;
      localStorage.removeItem("authState");
    },
    setAuthLoaded: (state) => {
      state.isAuthLoaded = true;
    },
  },
});

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  setCredentials,
  finishedInitialLoad,
  tokenRefreshSuccess,
  tokenRefreshFailure,
  setAuthLoaded,
} = authSlice.actions;
export default authSlice.reducer;

// Selectors
export const selectAccessToken = (state: { auth: AuthState }) =>
  state.auth.accessToken;
export const selectRefreshToken = (state: { auth: AuthState }) =>
  state.auth.refreshToken;
export const selectIsAuthenticated = (state: { auth: AuthState }) =>
  state.auth.isAuthenticated;
export const selectAuthLoading = (state: { auth: AuthState }) =>
  state.auth.isLoading;
export const selectAuthError = (state: { auth: AuthState }) => state.auth.error;


