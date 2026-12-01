import type { VendorStat } from "../../../types/interface/vendor/vendor.interface";


export const vendorStats: VendorStat[] = [
  {
    id: 1,
    title: "Total Revenue",
    value: "₹84,500",
    change: "+12.5%",
    description: "vs last month",
    icon: "revenue",
    color: "#B58B39",
    bg: "#FFF5DF",
  },
  {
    id: 2,
    title: "Total Bookings",
    value: "126",
    change: "+8.2%",
    description: "vs last month",
    icon: "bookings",
    color: "#6484D6",
    bg: "#EDF2FF",
  },
  {
    id: 3,
    title: "Listed Furniture",
    value: "48",
    change: "+5.4%",
    description: "vs last month",
    icon: "furniture",
    color: "#36A789",
    bg: "#E9F8F2",
  },
  {
    id: 4,
    title: "Pending Requests",
    value: "12",
    change: "Needs attention",
    description: "booking requests",
    icon: "pending",
    color: "#D99A42",
    bg: "#FFF4E5",
  },
];
