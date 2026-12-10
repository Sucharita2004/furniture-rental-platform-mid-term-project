import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import {
  getVendorFurniturefns,
  createVendorFurniturefns,
  updateVendorFurniturefns,
  deleteVendorFurniturefns,
} from "../../../services/helper/api-functions/vendor/vendorFurniture.function";
import type {
  VendorFurniture,
  VendorFurnitureListResponse,
  VendorFurniturePayload,
  VendorFurnitureState,
} from "../../../types/interface/vendor/VendorFurniture.interface";

interface FetchPayload {
  page: number;
  limit: number;
  searchTerm: string;
  availabilityFilter: string;
}

interface UpdatePayload {
  furnitureId: string;
  oldImageId: string;
  data: VendorFurniturePayload;
}

interface DeletePayload {
  furnitureId: string;
  imageId: string;
}

const initialState: VendorFurnitureState = {
  furniture: [],
  selectedFurniture: null,

  isDialogOpen: false,
  isEditMode: false,

  isLoading: false,
  isSubmitting: false,
  error: null,

  page: 1,
  limit: 5,
  total: 0,

  searchTerm: "",
  availabilityFilter: "All",
};

export const getVendorFurnitureThunk = createAsyncThunk<
  VendorFurnitureListResponse,
  FetchPayload,
  { rejectValue: string }
>("vendorFurniture/getAll", async (payload, { rejectWithValue }) => {
  try {
    return await getVendorFurniturefns(
      payload.page,
      payload.limit,
      payload.searchTerm,
      payload.availabilityFilter,
    );
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Unable to load furniture.",
    );
  }
});

export const createVendorFurnitureThunk = createAsyncThunk<
  VendorFurniture,
  VendorFurniturePayload,
  { rejectValue: string }
>("vendorFurniture/create", async (payload, { rejectWithValue }) => {
  try {
    const response = await createVendorFurniturefns(payload);

    if (!response.data) {
      return rejectWithValue("Furniture could not be created.");
    }

    return response.data;
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Unable to create furniture.",
    );
  }
});

export const updateVendorFurnitureThunk = createAsyncThunk<
  VendorFurniture,
  UpdatePayload,
  { rejectValue: string }
>("vendorFurniture/update", async (payload, { rejectWithValue }) => {
  try {
    const response = await updateVendorFurniturefns(
      payload.furnitureId,
      payload.data,
      payload.oldImageId,
    );

    if (!response.data) {
      return rejectWithValue("Furniture could not be updated.");
    }

    return response.data;
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Unable to update furniture.",
    );
  }
});

export const deleteVendorFurnitureThunk = createAsyncThunk<
  DeletePayload,
  DeletePayload,
  { rejectValue: string }
>("vendorFurniture/delete", async (payload, { rejectWithValue }) => {
  try {
    await deleteVendorFurniturefns(payload.furnitureId, payload.imageId);

    return payload;
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Unable to delete furniture.",
    );
  }
});

const vendorFurnitureSlice = createSlice({
  name: "vendorFurniture",
  initialState,
  reducers: {
    openAddFurnitureDialog: (state) => {
      state.selectedFurniture = null;
      state.isEditMode = false;
      state.isDialogOpen = true;
    },

    openEditFurnitureDialog: (
      state,
      action: PayloadAction<VendorFurniture>,
    ) => {
      state.selectedFurniture = action.payload;
      state.isEditMode = true;
      state.isDialogOpen = true;
    },

    closeFurnitureDialog: (state) => {
      state.isDialogOpen = false;
      state.selectedFurniture = null;
      state.isEditMode = false;
    },

    setVendorFurniturePage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },

    setVendorFurnitureLimit: (state, action: PayloadAction<number>) => {
      state.limit = action.payload;
      state.page = 1;
    },

    setVendorFurnitureSearch: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
      state.page = 1;
    },

    setVendorFurnitureAvailability: (state, action: PayloadAction<string>) => {
      state.availabilityFilter = action.payload;
      state.page = 1;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getVendorFurnitureThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getVendorFurnitureThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.furniture = action.payload.rows;
        state.total = action.payload.total;
      })
      .addCase(getVendorFurnitureThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Unable to load furniture.";
      })

      .addCase(createVendorFurnitureThunk.pending, (state) => {
        state.isSubmitting = true;
      })
      .addCase(createVendorFurnitureThunk.fulfilled, (state) => {
        state.isSubmitting = false;
        state.isDialogOpen = false;
      })
      .addCase(createVendorFurnitureThunk.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload ?? "Unable to create furniture.";
      })

      .addCase(updateVendorFurnitureThunk.pending, (state) => {
        state.isSubmitting = true;
      })
      .addCase(updateVendorFurnitureThunk.fulfilled, (state) => {
        state.isSubmitting = false;
        state.isDialogOpen = false;
      })
      .addCase(updateVendorFurnitureThunk.rejected, (state, action) => {
        state.isSubmitting = false;
        state.error = action.payload ?? "Unable to update furniture.";
      })

      .addCase(deleteVendorFurnitureThunk.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteVendorFurnitureThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.furniture = state.furniture.filter(
          (item) => item.$id !== action.payload.furnitureId,
        );

        state.total = Math.max(0, state.total - 1);
      })
      .addCase(deleteVendorFurnitureThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? "Unable to delete furniture.";
      });
  },
});

export const {
  openAddFurnitureDialog,
  openEditFurnitureDialog,
  closeFurnitureDialog,
  setVendorFurniturePage,
  setVendorFurnitureLimit,
  setVendorFurnitureSearch,
  setVendorFurnitureAvailability,
} = vendorFurnitureSlice.actions;

export default vendorFurnitureSlice.reducer;
