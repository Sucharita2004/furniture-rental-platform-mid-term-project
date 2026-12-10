export type FurnitureApprovalStatus = "pending" | "approved" | "rejected";

export interface VendorFurniture {
  $id: string;
  $createdAt: string;
  $updatedAt: string;
  vendorId: string;
  name: string;
  description: string;
  categoryId: string;
  pricePerDay: number;
  originalPrice: number;
  image: string;
  stock: number;
  isAvailable: boolean;
  isPublished: boolean;
  approvalStatus?: "pending" | "approved" | "rejected";
  rejectionReason?: string;
  reviewedAt?: string;
}

export interface VendorFurnitureFormValues {
  name: string;
  description: string;
  categoryId: string;
  pricePerDay: number;
  originalPrice: number;
  stock: number;
  isAvailable: boolean;
  isPublished: boolean;
  image: FileList;
}

export interface VendorFurniturePayload {
  name: string;
  description: string;
  categoryId: string;
  pricePerDay: number;
  originalPrice: number;
  stock: number;
  isAvailable: boolean;
  isPublished: boolean;
  image?: File;
}

export interface VendorFurnitureState {
  furniture: VendorFurniture[];
  selectedFurniture: VendorFurniture | null;
  isDialogOpen: boolean;
  isEditMode: boolean;
  isLoading: boolean;
  isSubmitting: boolean;
  error: string | null;
  page: number;
  limit: number;
  total: number;
  searchTerm: string;
  availabilityFilter: string;
}

export interface VendorFurnitureListResponse {
  rows: VendorFurniture[];
  total: number;
}

export interface VendorFurnitureResponse {
  success: boolean;
  message: string;
  data: VendorFurniture | null;
}
