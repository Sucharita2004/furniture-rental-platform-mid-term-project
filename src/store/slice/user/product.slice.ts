import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import { getProductfns } from "../../../services/helper/api-functions/user/product.function";
import type {
  ProductState,
  UserProduct,
} from "../../../types/interface/User/Furniture.interface";

const initialState: ProductState = {
  products: [],
  isLoading: false,
  isError: null,
  selectedCategory: "All",
  searchTerm: "",
  sortBy: "latest",
};

export const getProductThunk = createAsyncThunk<
  UserProduct[],
  void,
  { rejectValue: string }
>("product/get", async (_, { rejectWithValue }) => {
  const response = await getProductfns();

  if (!response.success) {
    return rejectWithValue(
      response.message ?? "Failed to fetch furniture products.",
    );
  }

  return response.data as UserProduct[];
});

const productSlice = createSlice({
  name: "product",
  initialState,

  reducers: {
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },

    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },

    setSortBy: (state, action: PayloadAction<string>) => {
      state.sortBy = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getProductThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(getProductThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload;
      })
      .addCase(getProductThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload ?? "Unable to load furniture products.";
      });
  },
});

export const { setSelectedCategory, setSearchTerm, setSortBy } =
  productSlice.actions;

export default productSlice.reducer;
