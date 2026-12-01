
export interface VendorStat {
  id: number;
  title: string;
  value: string;
  change: string;
  description: string;
  icon: string;
  color: string;
  bg: string;
}

export interface VendorBooking {
  id: string;
  customer: string;
  furniture: string;
  category: string;
  date: string;
  period: string;
  amount: number;
  status: "Active" | "Confirmed" | "Pending" | "Completed" | "Cancelled";
}

export interface VendorFurnitureItem {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  status: "Available" | "Rented" | "Maintenance";
  rating: number;
  bookings: number;
}

export interface VendorEarning {
  id: number;
  date: string;
  description: string;
  bookingId: string;
  amount: number;
  status: "Paid" | "Pending";
}
