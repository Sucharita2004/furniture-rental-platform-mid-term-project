export interface Category {
  $id: string;
  $createdAt: string;
  $updatedAt: string;
  name: string;
  description: string;
  imageId: string;
  isPublished: boolean;
}

export interface CategoryCardProps {
  item: Category;
  handleEditMode: (item: Category) => void;
  handleDelete: (item: Category) => void | Promise<void>;
  handleStatusChange: (item: Category) => void | Promise<void>;
}

export interface CategoryFormValues {
  name: string;
  description: string;
  image?: File;
}

export interface CategoryPayloadType {
  name: string;
  description: string;
  image?: File | null;
}
export interface UpdateCategoryPayload {
  id: string;
  payload: CategoryFormValues;
  oldImageId: string;
}

export interface CategoryDialogState {
  categoryDialog: boolean;
  isLoading: boolean;
  isError: string | null;
  imageUrl: string | null;
  isEdit: boolean;
  selectedCategory: Category | null;
}



export interface CategoryPagination {
  totalItems: number;
  totalPages: number;
  page: number;
  limit: number;
}

export interface CategoryState {
  isLoading: boolean;
  isError: string | null;
  adminCategories: Category[];
  searchTerm: string;
  dialog: CategoryDialogState;
  pagination: CategoryPagination;
  allCategories: Category[];
allCategoriesLoading: boolean;
allCategoriesError: string | null;
}


