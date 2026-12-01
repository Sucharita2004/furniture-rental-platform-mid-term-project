import type { AdminUser } from "../../../types/interface/Admin/User.interface";

const adminUsersData: AdminUser[] = [
  {
    id: 1,
    name: "Rahul Das",
    email: "rahul@example.com",
    phone: "+91 9876543210",
    joined: "2026-08-12",
    role: "Customer",
    status: "Active",
    totalOrders: 5,
  },
  {
    id: 2,
    name: "Priya Sen",
    email: "priya@example.com",
    phone: "+91 9876543211",
    joined: "2026-09-05",
    role: "Premium",
    status: "Active",
    totalOrders: 12,
  },
  {
    id: 3,
    name: "Amit Roy",
    email: "amit@example.com",
    phone: "+91 9876543212",
    joined: "2026-09-20",
    role: "Customer",
    status: "Inactive",
    totalOrders: 2,
  },
];

export default adminUsersData;