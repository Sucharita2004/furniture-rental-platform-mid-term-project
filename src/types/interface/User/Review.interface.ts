export interface Review {
  $id: string;
  furnitureId: string;
  furnitureName: string;
  userId: string;
  userName: string;
  userEmail: string;
  rating: number;
  comment: string;
  imageId: string;
  $createdAt?: string;
}

export interface ReviewPayload {
  furnitureId: string;
  furnitureName: string;
  userId: string;
  userName: string;
  userEmail: string;
  rating: number;
  comment: string;
  image?: File | null;
}

export interface UpdateReviewPayload {
  reviewId: string;
  userId: string;
  rating: number;
  comment: string;
  image?: File | null;
  oldImageId?: string;
}

export interface ReviewState {
  reviews: Review[];
  isLoading: boolean;
  isSubmitting: boolean;
  isError: string | null;
  averageRating: number;
  totalReviews: number;
  selectedFurnitureId: string | null;
}
