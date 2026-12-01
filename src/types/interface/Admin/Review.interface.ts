
export interface AdminReview {
  id: number;
  customerName: string;
  furnitureName: string;
  rating: number;
  comment: string;
  date: string;
  status: "Published" | "Hidden";
}
