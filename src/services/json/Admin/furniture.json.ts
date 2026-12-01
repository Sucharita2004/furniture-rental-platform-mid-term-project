import type { Furniture } from "../../../types/interface/Admin/Furniture.interface";

const furnitureData: Furniture[] = [
  {
    id: 1,
    name: "Modern Sofa",
    category: "Sofa",
    price: 1200,
    image: "/images/modern-sofa.jpg",
    status: "Available",
    description: "Comfortable modern sofa for your living room.",
  },
  {
    id: 2,
    name: "Wooden Dining Table",
    category: "Dining",
    price: 900,
    image: "/images/dining-table.jpg",
    status: "Rented",
    description: "Elegant wooden dining table for family use.",
  },
];

export default furnitureData;
