import type { VendorFurnitureItem } from "../../../types/interface/vendor/vendor.interface";


export const vendorFurniture: VendorFurnitureItem[] = [
  {
    id: 1,
    name: "Luxury Velvet Sofa",
    category: "Living Room",
    price: 4500,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900",
    status: "Rented",
    rating: 4.8,
    bookings: 24,
  },
  {
    id: 2,
    name: "Modern Queen Bed",
    category: "Bedroom",
    price: 6000,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900",
    status: "Available",
    rating: 4.9,
    bookings: 18,
  },
  {
    id: 3,
    name: "Wooden Dining Table",
    category: "Dining Room",
    price: 3200,
    image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=900",
    status: "Available",
    rating: 4.7,
    bookings: 15,
  },
  {
    id: 4,
    name: "Minimal Study Desk",
    category: "Workspace",
    price: 1800,
    image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=900",
    status: "Maintenance",
    rating: 4.6,
    bookings: 11,
  },
];
