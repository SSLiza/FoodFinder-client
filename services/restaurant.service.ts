import api from "./api";
import { Restaurant } from "@/types";

export interface RestaurantQueryParams {
  search?: string;
  category?: string;
  location?: string;
  priceRange?: string;
  minRating?: number | string;
  sort?: string;
  order?: "asc" | "desc";
  page?: number;
  limit?: number;
}

export interface RestaurantListResponse {
  success: boolean;
  message: string;
  data: Restaurant[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const fetchRestaurants = async (
  params?: RestaurantQueryParams
): Promise<RestaurantListResponse> => {
  const response = await api.get<RestaurantListResponse>("/restaurants", {
    params,
  });
  return response.data;
};

export const fetchRestaurantById = async (id: string): Promise<Restaurant> => {
  const response = await api.get<{ success: boolean; data: Restaurant }>(
    `/restaurants/${id}`
  );
  return response.data.data;
};
