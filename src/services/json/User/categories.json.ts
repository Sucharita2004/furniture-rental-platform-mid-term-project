import type { Category } from "../../../types/interface/User/Category.interface";

const categories: Category[] = [
  {
    id: 1,
    name: "Living Room",
    description: "Sofas, chairs & tables",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 2,
    name: "Bedroom",
    description: "Beds, wardrobes & more",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 3,
    name: "Dining Room",
    description: "Tables & dining chairs",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 4,
    name: "Office",
    description: "Desks, chairs & shelves",
    image:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=500&q=80",
  },
  {
    id: 5,
    name: "Outdoor",
    description: "Outdoor furniture",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=500&q=80",
  },
];

export default categories;