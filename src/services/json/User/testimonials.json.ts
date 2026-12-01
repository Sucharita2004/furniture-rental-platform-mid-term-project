import type { Testimonial } from "../../../types/interface/User/testimonial.interface";


const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Home Renter",
    rating: 5,
    review:
      "The furniture quality was excellent and the delivery process was completely hassle-free. My living room looks beautiful now.",
  },
  {
    id: 2,
    name: "Rahul Das",
    role: "Working Professional",
    rating: 5,
    review:
      "I needed furniture for my new apartment without spending too much. FurniRent made the entire rental process simple and affordable.",
  },
  {
    id: 3,
    name: "Ananya Roy",
    role: "Student",
    rating: 4,
    review:
      "The flexible rental plans were perfect for me. I could choose furniture according to my needs without making a long-term commitment.",
  },
];

export default testimonials;