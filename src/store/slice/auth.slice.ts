import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { AuthState } from "../../types/interface/auth/auth.interface";
import type { SignupPayload } from "../../types/interface/auth/signup.interface";
import type { LoginPayload } from "../../types/interface/auth/login.interface";

import {
  loginfns,
  logoutfns,
  registerfns,
} from "../../services/helper/api-functions/auth.function";
import Cookie from "js-cookie";

const initialState: AuthState = {
  authDialog: false,
  authMode: "LOGIN",
  logoutDialog: false,
  isLoading: false,
  isError: null,
  passwordVisibility: false,
  isAuthenticate: !!Cookie.get("user"),
  role: Cookie.get("role") || null,
  user: Cookie.get("user") ? JSON.parse(Cookie.get("user") as string) : null,
};

// Register
export const registerUserThunk = createAsyncThunk(
  "auth/register",
  async (payload: SignupPayload, { rejectWithValue }) => {
    const response = await registerfns(payload);

    if (response.success) {
      return response;
    }

    return rejectWithValue(response.message);
  },
);

// Login
export const loginUserThunk = createAsyncThunk(
  "auth/login",
  async (payload: LoginPayload, { rejectWithValue }) => {
    const response = await loginfns(payload);

    if (!response.success) {
      return rejectWithValue(response.message);
    }

    return response;
  },
);

// Logout
export const logoutUserThunk = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    const response = await logoutfns();

    if (response.success) {
      return response;
    }

    return rejectWithValue(response.message);
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    handleOpenAuthDialog: (state) => {
      state.authDialog = true;
    },

    handleCloseAuthDialog: (state) => {
      state.authDialog = false;
    },
    handleOpenLogoutDialog: (state) => {
      state.logoutDialog = true;
    },

    handleCloseLogoutDialog: (state) => {
      state.logoutDialog = false;
    },

    handleAuthModeChange: (state, action) => {
      state.authMode = action.payload;
    },
    togglePasswordVisibility: (state) => {
      state.passwordVisibility = !state.passwordVisibility;
    },
    
  },

  extraReducers: (builder) => {
    builder

      // Register
      .addCase(registerUserThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(registerUserThunk.fulfilled, (state) => {
        state.isLoading = false;
        state.isError = null;
        state.authDialog = true;
        state.authMode = "LOGIN";
      })

      .addCase(registerUserThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload as string;
      })

      // Login
      .addCase(loginUserThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(loginUserThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = null;
        state.authMode = "LOGIN";
        state.authDialog = false;
        state.isAuthenticate = true;
        state.user = action.payload.data;
        state.role = action.payload.data?.role ?? null;
        Cookie.set("user", JSON.stringify(action.payload.data));
        Cookie.set("role", action.payload.data?.role ?? "user");
      })

      .addCase(loginUserThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload as string;
      })

      // Logout
      .addCase(logoutUserThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(logoutUserThunk.fulfilled, (state) => {
        state.isLoading = false;
        state.isError = null;
        state.isAuthenticate = false;
        state.user = null;
        state.role = null;

        Cookie.remove("user");
        Cookie.remove("role");
      })

      .addCase(logoutUserThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload as string;
      });
  },
});

export const {
  handleOpenAuthDialog,
  handleCloseAuthDialog,
  handleOpenLogoutDialog,
  handleCloseLogoutDialog,
  handleAuthModeChange,
  togglePasswordVisibility,
} = authSlice.actions;

export default authSlice.reducer;
