import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type {
  Category,
  CategoryFormValues,
  CategoryState,
} from "../../../types/interface/Admin/category.interface";
import {
  createCategoryfns,
  deleteCategoryfns,
  getadminCategoryListfns,
  getAllAdminCategoriesfns,
  statusUpdateCategoryfns,
  updateCategoryfns,
} from "../../../services/helper/api-functions/admin/category.function";

const initialState: CategoryState = {
  isLoading: false,
  isError: null,
  adminCategories: [],
  allCategories: [],
  allCategoriesLoading: false,
  allCategoriesError: null,
  searchTerm: "",
  dialog: {
    categoryDialog: false,
    isLoading: false,
    isError: null,
    imageUrl: null,
    isEdit: false,
    selectedCategory: null,
  },

  pagination: {
    totalItems: 0,
    totalPages: 0,
    page: 1,
    limit: 5,
  },
};

export const getAllAdminCategoriesThunk = createAsyncThunk(
  "category/get-all",
  async (_, { rejectWithValue }) => {
    try {
      return await getAllAdminCategoriesfns();
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Unable to load all categories",
      );
    }
  },
);

export const getAdminCategoriesThunk = createAsyncThunk(
  "category/admin-list",
  async (params: { page: number; limit: number }, { rejectWithValue }) => {
    try {
      return await getadminCategoryListfns(params);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unable to load categories",
      );
    }
  },
);

export const CreateCategoryThunk = createAsyncThunk(
  "category/create",
  async (payload: CategoryFormValues, { rejectWithValue }) => {
    try {
      return await createCategoryfns(payload);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Category creation failed",
      );
    }
  },
);

export const UpdateCategoryThunk = createAsyncThunk(
  "category/update",
  async (
    params: {
      id: string;
      payload: CategoryFormValues;
      oldImageId: string;
    },
    { rejectWithValue },
  ) => {
    try {
      return await updateCategoryfns(params);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Category update failed",
      );
    }
  },
);

export const statusChangeCategoryThunk = createAsyncThunk(
  "category/status-change",
  async (
    category: { id: string; isPublished: boolean },
    { rejectWithValue },
  ) => {
    try {
      return await statusUpdateCategoryfns(category);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Status update failed",
      );
    }
  },
);

export const deleteCategoryThunk = createAsyncThunk(
  "category/delete",
  async (category: { id: string; imageId: string }, { rejectWithValue }) => {
    try {
      return await deleteCategoryfns(category);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Category deletion failed",
      );
    }
  },
);

const categorySlice = createSlice({
  name: "category",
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

    setLimit: (state, action: PayloadAction<number>) => {
      state.pagination.limit = action.payload;
      state.pagination.page = 1;
    },

    setCategorySearch: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },

    handleOpenCategoryDialog: (state) => {
      state.dialog.categoryDialog = true;
      state.dialog.isEdit = false;
      state.dialog.selectedCategory = null;
      state.dialog.imageUrl = null;
      state.dialog.isError = null;
    },
    handleEditCategoryDialog: (state, action: PayloadAction<Category>) => {
      state.dialog.categoryDialog = true;
      state.dialog.isEdit = true;
      state.dialog.selectedCategory = action.payload;
    },

    handleCloseCategoryDialog: (state) => {
      state.dialog.categoryDialog = false;
      state.dialog.isEdit = false;
      state.dialog.selectedCategory = null;
      state.dialog.imageUrl = null;
      state.dialog.isError = null;
    },

    setImageUrl: (state, action: PayloadAction<string | null>) => {
      state.dialog.imageUrl = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(getAllAdminCategoriesThunk.pending, (state) => {
        state.allCategoriesLoading = true;
        state.allCategoriesError = null;
      })

      .addCase(getAllAdminCategoriesThunk.fulfilled, (state, action) => {
        state.allCategoriesLoading = false;
        state.allCategories = action.payload.rows as unknown as Category[];
      })

      .addCase(getAllAdminCategoriesThunk.rejected, (state, action) => {
        state.allCategoriesLoading = false;
        state.allCategoriesError = action.payload as string;
      })

      .addCase(getAdminCategoriesThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(getAdminCategoriesThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.adminCategories = action.payload.rows as unknown as Category[];
        state.pagination.totalItems = action.payload.total;
        state.pagination.totalPages = Math.ceil(
          action.payload.total / state.pagination.limit,
        );
      })

      .addCase(getAdminCategoriesThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload as string;
      })

      .addCase(CreateCategoryThunk.pending, (state) => {
        state.dialog.isLoading = true;
        state.dialog.isError = null;
      })

      .addCase(CreateCategoryThunk.fulfilled, (state, action) => {
        state.dialog.isLoading = false;
        state.dialog.categoryDialog = false;
        state.dialog.imageUrl = null;
        state.dialog.selectedCategory = null;
        state.dialog.isEdit = false;
        state.adminCategories.unshift(action.payload as unknown as Category);
        state.pagination.totalItems += 1;
        state.pagination.totalPages = Math.ceil(
          state.pagination.totalItems / state.pagination.limit,
        );
      })

      .addCase(CreateCategoryThunk.rejected, (state, action) => {
        state.dialog.isLoading = false;
        state.dialog.isError = action.payload as string;
      })

      .addCase(UpdateCategoryThunk.pending, (state) => {
        state.dialog.isLoading = true;
        state.dialog.isError = null;
      })

      .addCase(UpdateCategoryThunk.fulfilled, (state, action) => {
        state.dialog.isLoading = false;
        state.dialog.categoryDialog = false;
        state.dialog.imageUrl = null;
        state.dialog.selectedCategory = null;
        state.dialog.isEdit = false;

        const updatedCategory = action.payload as unknown as Category;
        state.adminCategories = state.adminCategories.map((item) =>
          item.$id === updatedCategory.$id ? updatedCategory : item,
        );
      })

      .addCase(UpdateCategoryThunk.rejected, (state, action) => {
        state.dialog.isLoading = false;
        state.dialog.isError = action.payload as string;
      })
      .addCase(statusChangeCategoryThunk.fulfilled, (state, action) => {
        const { id, isPublished } = action.meta.arg;

        state.adminCategories = state.adminCategories.map((item) =>
          item.$id === id ? { ...item, isPublished } : item,
        );

        state.allCategories = state.allCategories.map((item) =>
          item.$id === id ? { ...item, isPublished } : item,
        );
      })
      .addCase(deleteCategoryThunk.fulfilled, (state, action) => {
        state.adminCategories = state.adminCategories.filter(
          (item) => item.$id !== action.payload,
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

      .addCase(deleteCategoryThunk.rejected, (_, action) => {
        console.error(
          "Category delete failed:",
          action.payload || action.error.message,
        );
      });
  },
});

export const {
  setPrev,
  setNext,
  setLimit,
  setCategorySearch,
  handleOpenCategoryDialog,
  handleEditCategoryDialog,
  handleCloseCategoryDialog,
  setImageUrl,
} = categorySlice.actions;

export default categorySlice.reducer;
