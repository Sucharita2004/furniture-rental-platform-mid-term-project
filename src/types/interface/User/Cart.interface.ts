export interface CartItem {
  furnitureId: string;
  name: string;
  description: string;
  categoryId: string;
  pricePerDay: number;
  originalPrice: number;
  image: string;
  quantity: number;
  stock: number;
  isAvailable: boolean;
}

export interface CartState {
  cartByUser: Record<string, CartItem[]>;
}

export interface AddToCartPayload {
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

export interface RemoveFromCartPayload {
  userId: string;
  furnitureId: string;
}

export interface UpdateCartQuantityPayload {
  userId: string;
  furnitureId: string;
  quantity: number;
}
