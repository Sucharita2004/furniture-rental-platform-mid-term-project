import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import type {
  AdminFurniture,
  AdminFurnitureState,
  FurnitureFormValues,
} from "../../../types/interface/Admin/AdminFurniture.interface";

import {
  getAdminFurniturefns,
  createAdminFurniturefns,
  updateAdminFurniturefns,
  deleteAdminFurniturefns,
  updateFurnitureStatusfns,
  reviewVendorFurniturefns,
} from "../../../services/helper/api-functions/admin/adminFurniture.function";

const initialState: AdminFurnitureState = {
  adminFurniture: [],
  isLoading: false,
  isError: null,
  searchTerm: "",
  categoryFilter: "all",
  statusFilter: "all",
  approvalFilter: "all",
  pagination: {
    totalItems: 0,
    totalPages: 0,
    page: 1,
    limit: 5,
  },
  dialog: {
    furnitureDialog: false,
    isEdit: false,
    selectedFurniture: null,
    isLoading: false,
    isError: null,
    imageUrl: null,
    
  },
};

export const getAdminFurnitureThunk = createAsyncThunk(
  "adminFurniture/get",
  async (
    {
      page,
      limit,
      approvalStatus = "all",
    }: {
      page: number;
      limit: number;
      approvalStatus?: string;
    },
    { rejectWithValue },
  ) => {
    const response = await getAdminFurniturefns(page, limit, approvalStatus);

    if (!response.success) {
      return rejectWithValue(response.message);
    }

    return response;
  },
);

export const createAdminFurnitureThunk = createAsyncThunk<
  { success: boolean; message: string; data: AdminFurniture },
  FurnitureFormValues,
  { rejectValue: string }
>("adminFurniture/create", async (payload, { rejectWithValue }) => {
  if (!payload.image) {
    return rejectWithValue("Please select a furniture image.");
  }

  const response = await createAdminFurniturefns({
    ...payload,
    image: payload.image,
  });

  if (!response.success) {
    return rejectWithValue(response.message ?? "Failed to create furniture");
  }

  if (!response.data) {
    return rejectWithValue("Furniture data not found.");
  }

  return {
    success: true,
    message: response.message ?? "Furniture created successfully",
    data: {
      ...response.data,
      name: payload.name,
      description: payload.description,
      categoryId: payload.categoryId,
      pricePerDay: payload.pricePerDay,
      originalPrice: payload.originalPrice,
      stock: payload.stock,
      isAvailable: payload.isAvailable,
      isPublished: payload.isPublished,
      image: response.data.image ?? "",
    } as AdminFurniture,
  };
});

export const updateAdminFurnitureThunk = createAsyncThunk(
  "adminFurniture/update",
  async (
    {
      rowId,
      payload,
    }: {
      rowId: string;
      payload: FurnitureFormValues & { oldImageId: string };
    },
    { rejectWithValue },
  ) => {
    const response = await updateAdminFurniturefns(rowId, payload);

    if (!response.success) {
      return rejectWithValue(response.message);
    }

    return response;
  },
);

export const deleteAdminFurnitureThunk = createAsyncThunk(
  "adminFurniture/delete",
  async (
    { id, imageId }: { id: string; imageId: string },
    { rejectWithValue },
  ) => {
    const response = await deleteAdminFurniturefns(id, imageId);

    if (!response.success) {
      return rejectWithValue(response.message);
    }

    return response;
  },
);

export const updateFurnitureStatusThunk = createAsyncThunk(
  "adminFurniture/updateStatus",
  async (
    { rowId, isAvailable }: { rowId: string; isAvailable: boolean },
    { rejectWithValue },
  ) => {
    const response = await updateFurnitureStatusfns(rowId, isAvailable);

    if (!response.success) {
      return rejectWithValue(response.message);
    }

    return response;
  },
);

export const reviewVendorFurnitureThunk = createAsyncThunk<
  {
    success: boolean;
    message: string;
  },
  {
    rowId: string;
    status: "approved" | "rejected";
    rejectionReason?: string;
  },
  { rejectValue: string }
>(
  "adminFurniture/review",
  async ({ rowId, status, rejectionReason = "" }, { rejectWithValue }) => {
    const response = await reviewVendorFurniturefns(
      rowId,
      status,
      rejectionReason,
    );

    if (!response.success) {
      return rejectWithValue(response.message ?? "Failed to review furniture.");
    }

    return {
      success: true,
      message: response.message ?? "Furniture reviewed successfully.",
    };
  },
);

const adminFurnitureSlice = createSlice({
  name: "adminFurniture",
  initialState,

  reducers: {
    setFurniturePrev: (state) => {
      if (state.pagination.page > 1) {
        state.pagination.page -= 1;
      }
    },

    setFurnitureNext: (state) => {
      if (state.pagination.page < state.pagination.totalPages) {
        state.pagination.page += 1;
      }
    },

    setFurnitureLimit: (state, action: PayloadAction<number>) => {
      state.pagination.limit = action.payload;
      state.pagination.page = 1;
    },

    setFurniturePage: (state, action: PayloadAction<number>) => {
      state.pagination.page = action.payload;
    },

    setFurnitureSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
      state.pagination.page = 1;
    },

    setFurnitureCategoryFilter: (state, action: PayloadAction<string>) => {
      state.categoryFilter = action.payload;
      state.pagination.page = 1;
    },

    setFurnitureStatusFilter: (state, action: PayloadAction<string>) => {
      state.statusFilter = action.payload;
      state.pagination.page = 1;
    },
    setFurnitureApprovalFilter: (
      state,
      action: PayloadAction<"all" | "pending" | "approved" | "rejected">,
    ) => {
      state.approvalFilter = action.payload;
      state.pagination.page = 1;
    },

    openFurnitureDialog: (state) => {
      state.dialog.furnitureDialog = true;
      state.dialog.isEdit = false;
      state.dialog.selectedFurniture = null;
      state.dialog.imageUrl = null;
      state.dialog.isError = null;
    },

    editFurnitureDialog: (state, action: PayloadAction<AdminFurniture>) => {
      state.dialog.furnitureDialog = true;
      state.dialog.isEdit = true;
      state.dialog.selectedFurniture = action.payload;
      state.dialog.imageUrl = null;
      state.dialog.isError = null;
    },

    closeFurnitureDialog: (state) => {
      state.dialog.furnitureDialog = false;
      state.dialog.isEdit = false;
      state.dialog.selectedFurniture = null;
      state.dialog.imageUrl = null;
      state.dialog.isError = null;
    },

    setFurnitureImageUrl: (state, action: PayloadAction<string | null>) => {
      state.dialog.imageUrl = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getAdminFurnitureThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(getAdminFurnitureThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.adminFurniture = action.payload.data as AdminFurniture[];
        state.pagination.totalItems = action.payload.total;
        state.pagination.totalPages = Math.ceil(
          action.payload.total / state.pagination.limit,
        );
      })
      .addCase(getAdminFurnitureThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload as string;
      })

      .addCase(createAdminFurnitureThunk.pending, (state) => {
        state.dialog.isLoading = true;
        state.dialog.isError = null;
      })
      .addCase(createAdminFurnitureThunk.fulfilled, (state, action) => {
        state.dialog.isLoading = false;
        state.dialog.furnitureDialog = false;
        state.dialog.imageUrl = null;

        state.adminFurniture.unshift(action.payload.data);
        state.pagination.totalItems += 1;
      })
      .addCase(createAdminFurnitureThunk.rejected, (state, action) => {
        state.dialog.isLoading = false;
        state.dialog.isError = action.payload as string;
      })

      .addCase(updateAdminFurnitureThunk.pending, (state) => {
        state.dialog.isLoading = true;
        state.dialog.isError = null;
      })
      .addCase(updateAdminFurnitureThunk.fulfilled, (state) => {
        state.dialog.isLoading = false;
        state.dialog.furnitureDialog = false;
        state.dialog.imageUrl = null;
      })
      .addCase(updateAdminFurnitureThunk.rejected, (state, action) => {
        state.dialog.isLoading = false;
        state.dialog.isError = action.payload as string;
      })

      .addCase(deleteAdminFurnitureThunk.fulfilled, (state, action) => {
        const deletedId = action.payload.data?.$id;

        state.adminFurniture = state.adminFurniture.filter(
          (item) => item.$id !== deletedId,
        );

        state.pagination.totalItems = Math.max(
          0,
          state.pagination.totalItems - 1,
        );

        state.pagination.totalPages = Math.ceil(
          state.pagination.totalItems / state.pagination.limit,
        );

        if (
          state.pagination.page > state.pagination.totalPages &&
          state.pagination.page > 1
        ) {
          state.pagination.page -= 1;
        }
      })

      .addCase(updateFurnitureStatusThunk.fulfilled, (state, action) => {
        const updated = state.adminFurniture.find(
          (item) => item.$id === action.meta.arg.rowId,
        );

        if (updated) {
          updated.isAvailable = action.meta.arg.isAvailable;
        }
      });
  },
});

export const {
  setFurniturePrev,
  setFurnitureNext,
  setFurnitureLimit,
  setFurniturePage,
  setFurnitureSearchTerm,
  setFurnitureCategoryFilter,
  setFurnitureStatusFilter,
  openFurnitureDialog,
  editFurnitureDialog,
  closeFurnitureDialog,
  setFurnitureImageUrl,
  setFurnitureApprovalFilter,
} = adminFurnitureSlice.actions;

export default adminFurnitureSlice.reducer;
