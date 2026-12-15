import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import {
  createContactMessage,
  getAllContactMessages,
  getContactMessageStats,
  updateContactMessageStatus,
  deleteContactMessage,
} from "../../../services/helper/api-functions/user/contact.function";

import type {
  ContactFormData,
  ContactState,
  ContactStatus,
} from "../../../types/interface/User/Contact.interface";

const initialState: ContactState = {
  messages: [],
  selectedMessage: null,
  isLoading: false,
  isSubmitting: false,
  isUpdating: false,
  isDeleting: false,
  isError: null,
  total: 0,
  page: 1,
  limit: 10,
  searchTerm: "",
  statusFilter: "All",
};

// Create message
export const createContactMessageThunk = createAsyncThunk(
  "contact/create",
  async (payload: ContactFormData, { rejectWithValue }) => {
    try {
      return await createContactMessage(payload);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Failed to send message."
      );
    }
  }
);

// Get messages
export const getContactMessagesThunk = createAsyncThunk(
  "contact/getAll",
  async (
    {
      page,
      limit,
      status,
    }: {
      page: number;
      limit: number;
      status: "All" | ContactStatus;
    },
    { rejectWithValue }
  ) => {
    try {
      return await getAllContactMessages({ page, limit, status });
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Failed to load messages."
      );
    }
  }
);

// Get statistics
export const getContactStatsThunk = createAsyncThunk(
  "contact/getStats",
  async (_, { rejectWithValue }) => {
    try {
      return await getContactMessageStats();
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Failed to load statistics."
      );
    }
  }
);

// Update status
export const updateContactStatusThunk = createAsyncThunk(
  "contact/updateStatus",
  async (
    { id, status }: { id: string; status: ContactStatus },
    { rejectWithValue }
  ) => {
    try {
      return await updateContactMessageStatus(id, status);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Failed to update message."
      );
    }
  }
);

// Delete message
export const deleteContactMessageThunk = createAsyncThunk(
  "contact/delete",
  async (id: string, { rejectWithValue }) => {
    try {
      return await deleteContactMessage(id);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Failed to delete message."
      );
    }
  }
);

const contactSlice = createSlice({
  name: "contact",
  initialState,

  reducers: {
    setContactPage: (state, action) => {
      state.page = action.payload;
    },

    setContactLimit: (state, action) => {
      state.limit = action.payload;
      state.page = 1;
    },

    setContactSearch: (state, action) => {
      state.searchTerm = action.payload;
      state.page = 1;
    },

    setContactStatusFilter: (state, action) => {
      state.statusFilter = action.payload;
      state.page = 1;
    },

    setSelectedContact: (state, action) => {
      state.selectedMessage = action.payload;
    },

    clearSelectedContact: (state) => {
      state.selectedMessage = null;
    },

    clearContactError: (state) => {
      state.isError = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(createContactMessageThunk.pending, (state) => {
        state.isSubmitting = true;
        state.isError = null;
      })
      .addCase(createContactMessageThunk.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.messages.unshift(action.payload);
        state.total += 1;
      })
      .addCase(createContactMessageThunk.rejected, (state, action) => {
        state.isSubmitting = false;
        state.isError = action.payload as string;
      })

      .addCase(getContactMessagesThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(getContactMessagesThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.messages = action.payload.rows;
        state.total = action.payload.total;
      })
      .addCase(getContactMessagesThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload as string;
      })

      .addCase(getContactStatsThunk.rejected, (state, action) => {
        state.isError = action.payload as string;
      })

      .addCase(updateContactStatusThunk.pending, (state) => {
        state.isUpdating = true;
      })
      .addCase(updateContactStatusThunk.fulfilled, (state, action) => {
        state.isUpdating = false;
        state.messages = state.messages.map((message) =>
          message.$id === action.payload.$id ? action.payload : message
        );

        if (state.selectedMessage?.$id === action.payload.$id) {
          state.selectedMessage = action.payload;
        }
      })
      .addCase(updateContactStatusThunk.rejected, (state, action) => {
        state.isUpdating = false;
        state.isError = action.payload as string;
      })

      .addCase(deleteContactMessageThunk.pending, (state) => {
        state.isDeleting = true;
      })
      .addCase(deleteContactMessageThunk.fulfilled, (state, action) => {
        state.isDeleting = false;
        state.messages = state.messages.filter(
          (message) => message.$id !== action.payload
        );
        state.total = Math.max(0, state.total - 1);
        state.selectedMessage = null;
      })
      .addCase(deleteContactMessageThunk.rejected, (state, action) => {
        state.isDeleting = false;
        state.isError = action.payload as string;
      });
  },
});

export const {
  setContactPage,
  setContactLimit,
  setContactSearch,
  setContactStatusFilter,
  setSelectedContact,
  clearSelectedContact,
  clearContactError,
} = contactSlice.actions;

export default contactSlice.reducer;