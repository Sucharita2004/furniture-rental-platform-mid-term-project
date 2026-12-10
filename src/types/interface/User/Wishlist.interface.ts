export interface WishlistItem {
  furnitureId: string;
  name: string;
  description: string;
  categoryId: string;
  pricePerDay: number;
  originalPrice: number;
  image: string;
  stock: number;
  isAvailable: boolean;
}

export interface WishlistState {
  wishlistByUser: Record<string, WishlistItem[]>;
}

export interface AddToWishlistPayload {
  userId: string;
  furniture: {
    $id: string;
    name: string;
    description: string;
    categoryId: string;
    pricePerDay: number;
    originalPrice: number;
    image: string;
    stock: number;
    isAvailable: boolean;
  };
}

export interface RemoveFromWishlistPayload {
  userId: string;
  furnitureId: string;
}
