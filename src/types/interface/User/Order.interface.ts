export type OrderStatus = "pending" | "active" | "fulfilled" | "cancelled";

export type PaymentStatus = "Pending" | "Paid" | "Failed";

export interface OrderItemInput {
  furnitureId: string;
  furnitureName: string;
  furnitureImage?: string;
  quantity: number;
  pricePerDay: number;
  rentalStartDate: string;
  rentalEndDate: string;
}

export interface CreateOrderPayload {
  userId: string;
  addressId?: string;
  userName: string;
  deliveryAddress: string;
  totalAmount: number;
  paymentMethod: string;
  items: OrderItemInput[];
}

export interface Order {
  $id: string;
  $createdAt: string;
  $updatedAt: string;

  userId: string;
  userName: string;

  addressId?: string;
  deliveryAddress: string;

  totalAmount: number;

  orderStatus: OrderStatus;
  paymentStatus: PaymentStatus;

  paymentMethod: string;
  orderDate: string;
}

export interface OrderItem {
  $id: string;
  $createdAt: string;
  $updatedAt: string;

  orderId: string;
  furnitureId: string;
  furnitureName: string;
  furnitureImage?: string;

  quantity: number;
  pricePerDay: number;

  rentalStartDate: string;
  rentalEndDate: string;

  totalDays: number;
  subtotal: number;
}

export interface OrderWithItems extends Order {
  items: OrderItem[];
}

export interface CreateOrderResponse {
  success: boolean;
  message: string;
  data: {
    order: Order;
    items: OrderItem[];
  };
}

export interface OrderState {
  orders: OrderWithItems[];
  userOrders: OrderWithItems[];
  selectedOrder: OrderWithItems | null;
  isLoading: boolean;
  isSubmitting: boolean;
  isError: string | null;
  total: number;

  searchTerm: string;
  activeStatus: string;
  detailsOpen: boolean;
  page: number;
  rowsPerPage: number;

  createRowOpen: boolean;
}