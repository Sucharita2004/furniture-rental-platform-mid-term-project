import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import type {
  CreateOrderPayload,
  OrderState,
  OrderWithItems,
} from "../../../types/interface/User/Order.interface";

import {
  createOrderfns,
  getAllOrdersfns,
  getUserOrdersfns,
} from "../../../services/helper/api-functions/user/order.function";

const initialState: OrderState = {
  orders: [],
  userOrders: [],
  selectedOrder: null,
  isLoading: false,
  isSubmitting: false,
  isError: null,
  total: 0,
  searchTerm: "",
  activeStatus: "All Orders",
  detailsOpen: false,
  page: 0,
  rowsPerPage: 5,
  createRowOpen: false,
};

export const createOrderThunk = createAsyncThunk<
  OrderWithItems,
  CreateOrderPayload,
  { rejectValue: string }
>("order/create", async (payload, { rejectWithValue }) => {
  try {
    const response = await createOrderfns(payload);

    if (!response.success || !response.data) {
      return rejectWithValue(response.message || "Failed to create booking.");
    }

    return {
      ...response.data.order,
      items: response.data.items,
    };
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Failed to create booking.",
    );
  }
});

// Get Logged-in User Orders
export const getUserOrdersThunk = createAsyncThunk<
  { rows: OrderWithItems[]; total: number },
  string,
  { rejectValue: string }
>("order/getUserOrders", async (userId, { rejectWithValue }) => {
  try {
    return await getUserOrdersfns(userId);
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Failed to fetch your bookings.",
    );
  }
});

// Get All Orders
export const getAllOrdersThunk = createAsyncThunk<
  { rows: OrderWithItems[]; total: number },
  { page: number; limit: number },
  { rejectValue: string }
>("order/getAllOrders", async (params, { rejectWithValue }) => {
  try {
    return await getAllOrdersfns(params);
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Failed to fetch all bookings.",
    );
  }
});

// Order Slice
const orderSlice = createSlice({
  name: "order",
  initialState,

  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
      state.page = 0;
    },

    setActiveStatus: (state, action: PayloadAction<string>) => {
      state.activeStatus = action.payload;
      state.page = 0;
    },

    setSelectedOrder: (state, action: PayloadAction<OrderWithItems | null>) => {
      state.selectedOrder = action.payload;
    },

    setDetailsOpen: (state, action: PayloadAction<boolean>) => {
      state.detailsOpen = action.payload;
    },

    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },

    setRowsPerPage: (state, action: PayloadAction<number>) => {
      state.rowsPerPage = action.payload;
      state.page = 0;
    },
    setCreateRowOpen: (state, action: PayloadAction<boolean>) => {
      state.createRowOpen = action.payload;
    },

    clearSelectedOrder: (state) => {
      state.selectedOrder = null;
      state.detailsOpen = false;
    },

    clearOrderError: (state) => {
      state.isError = null;
    },

    resetOrderState: () => initialState,
  },

  extraReducers: (builder) => {
    builder

      // Create Order
      .addCase(createOrderThunk.pending, (state) => {
        state.isSubmitting = true;
        state.isError = null;
      })

      .addCase(createOrderThunk.fulfilled, (state, action) => {
        state.isSubmitting = false;
        state.selectedOrder = action.payload;

        state.orders.unshift(action.payload);
        state.userOrders.unshift(action.payload);

        state.total += 1;
      })

      .addCase(createOrderThunk.rejected, (state, action) => {
        state.isSubmitting = false;
        state.isError = action.payload || "Failed to create booking.";
      })

      // Get User Orders
      .addCase(getUserOrdersThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(getUserOrdersThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userOrders = action.payload.rows;
        state.total = action.payload.total;
      })

      .addCase(getUserOrdersThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload || "Failed to fetch your bookings.";
      })

      // Get All Orders
      .addCase(getAllOrdersThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(getAllOrdersThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.orders = action.payload.rows;
        state.total = action.payload.total;
      })

      .addCase(getAllOrdersThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload || "Failed to fetch all bookings.";
      });
  },
});

export const {
  setSearchTerm,
  setActiveStatus,
  setSelectedOrder,
  setDetailsOpen,
  setPage,
  setRowsPerPage,
  setCreateRowOpen,
  clearSelectedOrder,
  clearOrderError,
  resetOrderState,
} = orderSlice.actions;

export default orderSlice.reducer;
