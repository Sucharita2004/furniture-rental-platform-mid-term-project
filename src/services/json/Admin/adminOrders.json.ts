import type { AdminOrder } from "../../../types/interface/Admin/Order.interface";



const adminOrdersData: AdminOrder[] = [
  {
    id: "ORD-1001",
    customerName: "Rahul Das",
    furnitureName: "Modern Sofa",
    orderDate: "2026-10-15",
    rentalDays: 7,
    totalAmount: 8400,
    status: "Confirmed",
  },
  {
    id: "ORD-1002",
    customerName: "Priya Sen",
    furnitureName: "Wooden Dining Table",
    orderDate: "2026-10-16",
    rentalDays: 3,
    totalAmount: 2700,
    status: "Pending",
  },
];

export default adminOrdersData;
