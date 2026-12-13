
import {
  createAsyncThunk,
  createSlice,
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
};

// Create Order
export const createOrderThunk = createAsyncThunk<
  OrderWithItems,
  CreateOrderPayload,
  { rejectValue: string }
>(
  "order/create",
  async (payload, { rejectWithValue }) => {
    try {
      const response = await createOrderfns(payload);

      if (!response.success || !response.data) {
        return rejectWithValue(
          response.message || "Failed to create booking."
        );
      }

      return {
        ...response.data.order,
        items: response.data.items,
      };
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Failed to create booking."
      );
    }
  }
);

// Get Logged-in User Orders
export const getUserOrdersThunk = createAsyncThunk<
  { rows: OrderWithItems[]; total: number },
  string,
  { rejectValue: string }
>(
  "order/getUserOrders",
  async (userId, { rejectWithValue }) => {
    try {
      return await getUserOrdersfns(userId);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Failed to fetch your bookings."
      );
    }
  }
);

// Get All Orders
export const getAllOrdersThunk = createAsyncThunk<
  { rows: OrderWithItems[]; total: number },
  { page: number; limit: number },
  { rejectValue: string }
>(
  "order/getAllOrders",
  async (params, { rejectWithValue }) => {
    try {
      const response = await getAllOrdersfns(params);

      return {
        rows: response.rows.map((order) => ({
          ...order,
          items: [],
        })),
        total: response.total,
      };
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Failed to fetch all bookings."
      );
    }
  }
);

const orderSlice = createSlice({
  name: "order",
  initialState,

  reducers: {
    clearSelectedOrder: (state) => {
      state.selectedOrder = null;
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
        state.isError =
          action.payload || "Failed to create booking.";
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
        state.isError =
          action.payload || "Failed to fetch your bookings.";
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
        state.isError =
          action.payload || "Failed to fetch all bookings.";
      });
  },
});

export const {
  clearSelectedOrder,
  clearOrderError,
  resetOrderState,
} = orderSlice.actions;

export default orderSlice.reducer;
