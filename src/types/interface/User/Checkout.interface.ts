
import type { ChangeEvent } from "react";

export interface RentalDate {
  startDate: string;
  endDate: string;
}

export interface CheckoutFormData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  notes: string;
}

export interface CheckoutRentalItem {
  furnitureId: string;
  name: string;
  image?: string;
  quantity: number;
  pricePerDay: number;
  rentalStartDate: string;
  rentalEndDate: string;
  totalDays: number;
  subtotal: number;
}

export type CheckoutChangeHandler = (
  event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => void;

export type RentalDateUpdateHandler = (
  furnitureId: string,
  field: keyof RentalDate,
  value: string
) => void;

export interface UserInfo {
  name?: string;
  email?: string;
}


export interface BookingSummaryProps {
  items: CheckoutRentalItem[];
  subtotal: number;
  deliveryCharge: number;
  totalAmount: number;
  isSubmitting: boolean;
  hasInvalidDates: boolean;
  formatCurrency: (amount: number) => string;
  getFurnitureImageUrl: (image?: string) => string;
}



 export interface CheckoutState {
  formData: CheckoutFormData;
  rentalDates: Record<string, RentalDate>;
  orderPlaced: boolean;
  orderId: string;
}
