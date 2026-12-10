export interface Furniture {
  id: string;
  name: string;
  category: string;
  categoryId: string;
  description: string;
  price: number;
  originalPrice: number;
  priceUnit: string;
  stock: number;
  availability: boolean;
  image: string;
}

export interface UserProduct {
  $id: string;
  name: string;
  description: string;
  categoryId: string;
  pricePerDay: number;
  originalPrice: number;
  stock: number;
  image: string;
  isAvailable: boolean;
  isPublished: boolean;
  $createdAt?: string;
}

export interface ProductState {
  products: UserProduct[];
  isLoading: boolean;
  isError: string | null;
  selectedCategory: string;
  searchTerm: string;
  sortBy: string;
}
