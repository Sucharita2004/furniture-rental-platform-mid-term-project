
export interface Furniture {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  status: "Available" | "Rented" | "Maintenance";
  description: string;
}


