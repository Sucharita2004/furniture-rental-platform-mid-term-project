export interface AdminUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  joined: string;
  role: "Customer" | "Premium";
  status: "Active" | "Inactive";
  totalOrders: number;
}