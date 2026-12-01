import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type {
  AdminUsersState,
  UpdateUserRolePayload,
  UpdateUserStatusPayload,
} from "../../../types/interface/Admin/AdminUser.interface";
import {
  deleteAdminUserfns,
  getAdminUsersfns,
  updateUserRolefns,
  updateUserStatusfns,
} from "../../../services/helper/api-functions/adminUser.function";

const initialState: AdminUsersState = {
  isLoading: false,
  isError: null,
  adminUsers: [],
  searchTerm: "",
  pagination: {
    totalItems: 0,
    totalPages: 0,
    page: 1,
    limit: 5,
  },
};

// Get Admin Users
export const getAdminUsersThunk = createAsyncThunk(
  "adminUsers/getAdminUsers",
  async (
    { page, limit }: { page: number; limit: number },
    { rejectWithValue },
  ) => {
    const response = await getAdminUsersfns(page, limit);

    if (!response.success) {
      return rejectWithValue(response.message);
    }

    return response;
  },
);

// Update User Role
export const updateUserRoleThunk = createAsyncThunk(
  "admin-users/update-role",
  async (payload: UpdateUserRolePayload, { rejectWithValue }) => {
    const response = await updateUserRolefns(payload.rowId, payload.role);

    if (response.success) {
      return response;
    }

    return rejectWithValue(response.message);
  },
);

// Update User Status
export const updateUserStatusThunk = createAsyncThunk(
  "admin-users/update-status",
  async (payload: UpdateUserStatusPayload, { rejectWithValue }) => {
    const response = await updateUserStatusfns(payload.rowId, payload.isActive);

    if (response.success) {
      return response;
    }

    return rejectWithValue(response.message);
  },
);

// Delete User
export const deleteAdminUserThunk = createAsyncThunk(
  "admin-users/delete",
  async (rowId: string, { rejectWithValue }) => {
    const response = await deleteAdminUserfns(rowId);

    if (response.success) {
      return response;
    }

    return rejectWithValue(response.message);
  },
);

//Get all users
// export const getAllUsersThunk = createAsyncThunk(
//   "adminUsers/getAllUsers",
//   async (
//     { page, limit }: { page: number; limit: number },
//     { rejectWithValue },
//   ) => {
//     const response = await getAllUsers(page, limit);

//     if (!response.success) {
//       return rejectWithValue(response.message);
//     }

//     return response;
//   },
// );

const adminUsersSlice = createSlice({
  name: "adminUsers",
  initialState,

  reducers: {
    setPrev: (state) => {
      if (state.pagination.page > 1) {
        state.pagination.page -= 1;
      }
    },

    setNext: (state) => {
      if (state.pagination.page < state.pagination.totalPages) {
        state.pagination.page += 1;
      }
    },

    setLimit: (state, action) => {
      state.pagination.limit = action.payload;
      state.pagination.page = 1;
    },

    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.pagination.page = 1;
    },
    setPage: (state, action) => {
      state.pagination.page = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder

      // Get Users
      .addCase(getAdminUsersThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(getAdminUsersThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = null;

        state.adminUsers = action.payload.data.map((user: any) => ({
          ...user,
          isActive: user.isActive ?? true,
        }));

        state.pagination.totalItems = action.payload.total;

        state.pagination.totalPages = Math.ceil(
          action.payload.total / state.pagination.limit,
        );

        if (
          state.pagination.totalPages > 0 &&
          state.pagination.page > state.pagination.totalPages
        ) {
          state.pagination.page = state.pagination.totalPages;
        }
      })

      .addCase(getAdminUsersThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload as string;
      })

      // Update Role
      .addCase(updateUserRoleThunk.fulfilled, (state, action) => {
        const updatedUser = state.adminUsers.find(
          (user) => user.$id === action.meta.arg.rowId,
        );

        if (updatedUser) {
          updatedUser.role = action.meta.arg.role;
        }
      })

      // Update Status
      .addCase(updateUserStatusThunk.fulfilled, (state, action) => {
        const updatedUser = state.adminUsers.find(
          (user) => user.$id === action.meta.arg.rowId,
        );

        if (updatedUser) {
          updatedUser.isActive = action.meta.arg.isActive;
        }
      })

      // Delete User
      .addCase(deleteAdminUserThunk.fulfilled, (state, action) => {
        const deletedId = action.payload.data?.$id;

        state.adminUsers = state.adminUsers.filter(
          (user) => user.$id !== deletedId,
        );

        state.pagination.totalItems = state.adminUsers.length;
        state.pagination.totalPages = Math.ceil(
          state.pagination.totalItems / state.pagination.limit,
        );

        if (
          state.pagination.page > state.pagination.totalPages &&
          state.pagination.page > 1
        ) {
          state.pagination.page -= 1;
        }
      });
  },
});

export const { setPrev, setNext, setLimit, setSearchTerm, setPage } =
  adminUsersSlice.actions;

export default adminUsersSlice.reducer;
