
export interface AdminOrder {
  id: string;
  customerName: string;
  furnitureName: string;
  orderDate: string;
  rentalDays: number;
  totalAmount: number;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
}
