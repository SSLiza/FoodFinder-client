export type Role = "USER" | "ADMIN" | "OWNER";
export type RestaurantStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  image?: string;
  restaurantCount?: number;
}

export interface Food {
  id: string;
  name: string;
  description?: string;
  price: number;
  image?: string;
  restaurantId: string;
  restaurantName?: string;
  rating?: number;
  categoryName?: string;
  isPopular?: boolean;
}

export interface Review {
  id: string;
  rating: number;
  comment?: string;
  userId?: string;
  user?: { id: string; name: string; email: string };
  userName?: string;
  userAvatar?: string;
  createdAt: string;
}

export interface Restaurant {
  id: string;
  name: string;
  description?: string;
  address: string;
  phone?: string;
  image?: string;
  rating: number;
  totalReviews: number;
  priceRange: "$" | "$$" | "$$$" | "$$$$";
  status: RestaurantStatus;
  categoryId: string;
  category?: Category;
  deliveryTime?: string;
  tags?: string[];
  foods?: Food[];
  reviews?: Review[];
}
