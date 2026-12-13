import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import type { AuthState } from "../../types/interface/auth/auth.interface";
import type { SignupPayload } from "../../types/interface/auth/signup.interface";

import type {
  LoginPayload,
  LoginResponse,
} from "../../types/interface/auth/login.interface";

import {
  loginfns,
  logoutfns,
  registerfns,
} from "../../services/helper/api-functions/auth.function";

import type {
  ApiErrorResponse,
  ApiResponse,
} from "../../types/interface/global.interface";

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
export const registerUserThunk = createAsyncThunk<
  ApiResponse,
  SignupPayload,
  { rejectValue: ApiErrorResponse }
>("auth/register", async (payload, { rejectWithValue }) => {
  const response = await registerfns(payload);

  if (response.success) {
    return response;
  }

  return rejectWithValue(response as ApiErrorResponse);
});

// Login
export const loginUserThunk = createAsyncThunk<
  LoginResponse,
  LoginPayload,
  { rejectValue: ApiErrorResponse }
>("auth/login", async (payload, { rejectWithValue }) => {
  const response = await loginfns(payload);

  if (!response.success || !response.data) {
    return rejectWithValue({
      success: false,
      message: response.message,
    });
  }

  const expiryTime = Date.now() + 24 * 60 * 60 * 1000;

  localStorage.setItem("authExpiresAt", String(expiryTime));

  return {
    success: true,
    message: response.message,
    data: {
      $id: response.data.$id,
      name: response.data.name,
      email: response.data.email,
      role: response.data.role,
    },
  };
});

// Logout
export const logoutUserThunk = createAsyncThunk<
  ApiResponse,
  void,
  { rejectValue: ApiErrorResponse }
>("auth/logout", async (_, { rejectWithValue }) => {
  const response = await logoutfns();

  if (response.success) {
    return response;
  }

  return rejectWithValue(response as ApiErrorResponse);
});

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

    handleAuthModeChange: (
      state,
      action: PayloadAction<AuthState["authMode"]>,
    ) => {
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
        state.isError =
          action.payload?.message ??
          action.error.message ??
          "Registration failed";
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
        state.role = action.payload.data.role;

        Cookie.set("user", JSON.stringify(action.payload.data));
        Cookie.set("role", action.payload.data.role);
      })

      .addCase(loginUserThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError =
          action.payload?.message ?? action.error.message ?? "Login failed";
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
        state.logoutDialog = false;

        Cookie.remove("user");
        Cookie.remove("role");
        localStorage.removeItem("authExpiresAt");
      })

      .addCase(logoutUserThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError =
          action.payload?.message ?? action.error.message ?? "Logout failed";
        state.isAuthenticate = false;
        state.user = null;
        state.role = null;
        state.logoutDialog = false;

        Cookie.remove("user");
        Cookie.remove("role");
        localStorage.removeItem("authExpiresAt");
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
