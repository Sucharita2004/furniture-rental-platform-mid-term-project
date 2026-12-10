import type { Category } from "./category.interface";

export interface AdminFurniture {
  $id: string;
  $createdAt: string;
  $updatedAt: string;
  vendorId?: string;
  approvalStatus?: "pending" | "approved" | "rejected";
  rejectionReason?: string;
  reviewedAt?: string;
  name: string;
  description: string;
  categoryId: string;
  pricePerDay: number;
  originalPrice: number;
  image: string;
  stock: number;
  isAvailable: boolean;
  isPublished: boolean;
}

export interface FurnitureFormValues {
  name: string;
  description: string;
  categoryId: string;
  pricePerDay: number;
  originalPrice: number;
  stock: number;
  image?: File;
  isAvailable: boolean;
  isPublished: boolean;
}

export interface AdminFurnitureState {
  adminFurniture: AdminFurniture[];
  isLoading: boolean;
  isError: string | null;
  searchTerm: string;
  categoryFilter: string;
  statusFilter: string;
  approvalFilter: "all" | "pending" | "approved" | "rejected";
  pagination: {
    totalItems: number;
    totalPages: number;
    page: number;
    limit: number;
  };
  dialog: {
    furnitureDialog: boolean;
    isEdit: boolean;
    selectedFurniture: AdminFurniture | null;
    isLoading: boolean;
    isError: string | null;
    imageUrl: string | null;
  };
}

export interface FurnitureDialogPayload {
  isEdit: boolean;
  selectedFurniture: AdminFurniture | null;
}

export interface DeleteFurniturePayload {
  id: string;
  imageId: string;
}

export interface FurnitureRowProps {
  item: AdminFurniture;
  onEdit: (item: AdminFurniture) => void;
  onDelete: (item: AdminFurniture) => void;

  onReview?: (
    item: AdminFurniture,
    status: "approved" | "rejected",
    rejectionReason?: string,
  ) => void;
}



export interface FurnitureFormValue {
  name: string;
  categoryId: string;
  pricePerDay: string;
  stock: string;
  description: string;
}

export interface FurnitureFormProps {
  value: FurnitureFormValue;
  onChange: (value: FurnitureFormValue) => void;
  categories: Category[];
  isEdit?: boolean;
  isLoading?: boolean;
}